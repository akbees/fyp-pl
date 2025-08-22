<?php

namespace App\Service;

use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Psr\Log\LoggerInterface;
use Exception;
use Symfony\Component\DependencyInjection\ParameterBag\ParameterBagInterface;

class MailerService
{
    public function __construct(
        private MailerInterface $mailer,
        private ParameterBagInterface $parameterBag,
        private LoggerInterface $logger,
    )
    {
    }

    /**
     * sending email from Mailtrap
     * @param string $receiver the email address to sent email
     * @param string $subject the email subject
     * @param string $template the twig template to send
     * @param array $contextData confirmed booking data
     * @return bool true on success false on failure
     */
    function sendMail(
        string $receiver,
        string $subject,
        string $template,
        array $contextData
    ): bool
    {
        try
        {
            $sender = $_ENV['MAILTRAP_SENDER'];
            $replyTo = $_ENV['MAILTRAP_REPLY'];

            $email = (new TemplatedEmail())
                ->from($sender)
                ->to($receiver)
                ->replyTo($replyTo)
                ->subject($subject)
                ->priority(Email::PRIORITY_HIGH)
                ->htmlTemplate($template)
                ->context($contextData);

            $this->mailer->send($email);

            return true;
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

            return false;
        }
    }

    /**
     * sending email to admin from Mailtrap
     * @param string $subject the email subject
     * @param string $template the twig template to send
     * @param array $contextData confirmed booking data
     * @return bool true on success false on failure
     */
    function sendMailToAdmin(
        string $subject,
        string $template,
        array $contextData
    ): bool
    {
        try
        {
            $adminEmailAddress = $_ENV['ADMIN_EMAIL'];
            $sender = $_ENV['MAILTRAP_SENDER'];
            $replyTo = $_ENV['MAILTRAP_REPLY'];

            $email = (new TemplatedEmail())
                ->from($sender)
                ->to($adminEmailAddress)
                ->replyTo($replyTo)
                ->subject($subject)
                ->priority(Email::PRIORITY_HIGH)
                ->htmlTemplate($template)
                ->context($contextData);

            $this->mailer->send($email);

            return true;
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

            return false;
        }
    }
}
