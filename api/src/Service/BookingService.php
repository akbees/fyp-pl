<?php

namespace App\Service;

use App\Model\BookingModel;
use Psr\Log\LoggerInterface;
use \Exception;

class BookingService
{
    public function __construct(
        private BookingModel $bookingModel,
        private LoggerInterface $logger,
    )
    {
    }

    /**
     * create new booking
     * @param array $bookingData hold event booking data
     * @return bool true on success and false on failure
     */
    function createBooking(array $bookingData): bool
    {
        try
        {
            return $this->bookingModel->addBooking($bookingData);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to create payment intent: ' . $error->getMessage(),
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
     * update booking status
     * @param string $status the booking new status
     * @return bool true on success and false on failure
     */
    function updateStatus(string $paymentId, string $status): bool
    {
        try
        {
            return $this->bookingModel->updateStatus($paymentId, $status);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update booking status: ' . $error->getMessage(),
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
     * get booking by payment id
     * @param string $paymentId the booking stripe payment id
     * @return array
     */
    function getBookingByPaymentId(string $paymentId): array
    {
        try
        {
            return $this->bookingModel->getBookingByPaymentId($paymentId);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch booking by payment id: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return [];
        }
    }
}
