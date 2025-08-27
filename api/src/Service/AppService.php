<?php

namespace App\Service;

use App\Service\MailerService;
use Psr\Log\LoggerInterface;
use Exception;

class AppService
{
    public function __construct(
        private MailerService $mailerService,
        private LoggerInterface $logger,
    )
    {
    }

    /**
     * sending contact us form message
     * @param array $data the email data
     * @return array
     * return array key error return bool
     * return array key message define status
     */
    function sendMailToAdmin(array $data): array
    {
        try
        {
            $name = $data['fullname'];
            $sender = $data['email'];
            $subject = $data['subject'];
            $context = [
                'name' => $name,
                'userEmail' => $data['email'],
                'subject' => $data['subject'],
                'message' => $data['message']
            ];
            $emailTemplate = 'email/contactus-form-message.html.twig';

            $mailedToAdmin = $this->mailerService->sendMailToAdmin(
                $subject,
                $emailTemplate,
                $context
            );

            if ($mailedToAdmin)
            {
                return [
                    'error' => false,
                    'message' => "message sent successfully"
                ];
            }

            return [
                'error' => true,
                'message' => "message not sent"
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to send email to admin: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return [
                'error' => true,
                'message' => "internal server error occured"
            ];
        }
    }
}
