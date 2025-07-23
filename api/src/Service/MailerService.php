<?php

namespace App\Service;

use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Psr\Log\LoggerInterface;
use Exception;

class MailerService
{
    public function __construct(
        private MailerInterface $mailer,
        private LoggerInterface $logger,
    )
    {
    }

    /**
     * sending email from MailJet
     */
    function sendMail()
    {
        try
        {
            $receiver = '';

            $sender = $_ENV['MAILTRAP_SENDER'];
            $replyTo = $_ENV['MAILTRAP_REPLY'];

            $contextData = [
                'expiration_date' => new \DateTime('+7 days'),
                'username' => 'user1702',
            ];

            $email = (new TemplatedEmail())
                ->from($sender)
                ->to($receiver)
                ->subject('User Registration')
                ->priority(Email::PRIORITY_HIGH)
                ->htmlTemplate('/email/registration.html.twig')
                ->context([
                    'data' => $contextData
                ]);

            $this->mailer->send($email);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to send email: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );
        }
    }
}
