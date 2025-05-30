<?php

namespace App\Service;

use Symfony\Component\Notifier\Message\SmsMessage;
use Symfony\Component\Notifier\Transport\Dsn;
use Symfony\Component\Notifier\Bridge\Infobip\InfobipTransportFactory;
use Psr\Log\LoggerInterface;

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
    function sendSMS(): array
    {
        try
        {
            $receiver = "";
            $message = "new sms service is ready!";
            $dsn = new Dsn($_ENV['INFOBIP_DSN']);
            $transport = $this->transportFactory->create($dsn);

            $this->message->phone($receiver);
            $this->message->subject($message);
            $this->message->from($_ENV['INFOBIP_SENDER_NAME']);

            $sentMessage = $transport->send($this->message);

            return [
                'error' => true,
                'message' => 'Message sent successfully!',
                'messageId' => $sentMessage->getMessageId()
            ];
        }
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }
}
