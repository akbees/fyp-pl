<?php

namespace App\Service;

use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

class MailerService
{
    public function __construct(private MailerInterface $mailer)
    {
    }

    /**
     * sending email from mailtrap
     */
    function sendMail()
    {
        $receiver = 'akbees11@gmail.com';

        $sender = $_ENV['MAILTRAP_SENDER'];
        $replyTo = $_ENV['MAILTRAP_REPLY'];

        $contextData = [
            'expiration_date' => new \DateTime('+7 days'),
            'username' => 'tiparess17',
        ];

        // MailJet version
        $email = (new TemplatedEmail())
            ->from($sender)
            ->to($receiver)
            ->subject('Password Reset')
            ->priority(Email::PRIORITY_HIGH)
            ->htmlTemplate('/email/registration.html.twig')
            ->context([
                'data' => $contextData
            ]);

        // echo "<pre>";
        // echo "from: " . $fromAddress;
        // echo "<br>";
        // echo "reply-to: " . $replyTo;
        // echo "</pre>";
        // die();

        $this->mailer->send($email);
    }
}
