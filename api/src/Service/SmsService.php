<?php

namespace App\Service;

use Symfony\Component\Notifier\Message\SmsMessage;
use Symfony\Component\Notifier\Transport\Dsn;
use Symfony\Component\Notifier\Bridge\Infobip\InfobipTransportFactory;
use Psr\Log\LoggerInterface;
use \Exception;

class SmsService
{
    public function __construct(
        private InfobipTransportFactory $transportFactory,
        private SmsMessage $message,
        private LoggerInterface $logger,
    )
    {
    }

    // send sms through infobip
    function sendSMS(string $message, string $receiver): array
    {
        try
        {
            $dsn = new Dsn($_ENV['INFOBIP_DSN']);
            $transport = $this->transportFactory->create($dsn);

            // set receiver mobile no with MU (230) code
            $this->message->phone('230' . $receiver);
            $this->message->subject($message);
            $this->message->from($_ENV['INFOBIP_SENDER_NAME']);

            $sentMessage = $transport->send($this->message);

            return [
                'error' => false,
                'message' => 'Message sent successfully!',
                'messageId' => $sentMessage->getMessageId()
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to send sms: ' . $error->getMessage(),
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
                'message' => 'Internal server error!'
            ];
        }
    }
}
