<?php

namespace App\Model;

use Exception;
use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;

class BookingModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * store new booking
     * @param array $newBooking hold the data of the new role
     * @return bool true on success and false on failure
     */
    public function addBooking(array $newBooking): bool
    {
        try
        {
            $sql = 'INSERT INTO tbl_booking 
                        (user_id, ticket_id, stripe_payment_id, quantity, total_cost, status)
                    VALUES 
                    (:userId, :ticketId, :stripePaymentId, :qty, :totalCost, :status)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('userId', $newBooking['userId']);
            $stmt->bindValue('ticketId', $newBooking['ticketId']);
            $stmt->bindValue('stripePaymentId', $newBooking['stripePaymentId']);
            $stmt->bindValue('qty', $newBooking['quantity']);
            $stmt->bindValue('totalCost', $newBooking['totalCost']);
            $stmt->bindValue('status', 'incomplete');
            $affectedRowsCount = $stmt->executeStatement();

            if ($affectedRowsCount > 0)
            {
                $bookingId = $this->connection->lastInsertId();
                return $this->addBookingAttendees($bookingId, $newBooking['attendees']);
            }

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to store new booking: ' . $error->getMessage(),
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
     * store new booking
     * @param array $newBooking hold the data of the new role
     * @return bool true on success and false on failure
     */
    public function addBookingAttendees(int $bookingId, array $attendees): bool
    {
        try
        {
            $this->connection->beginTransaction();
            $sql = 'INSERT INTO tbl_attendee 
                        (booking_id, firstname, lastname)
                    VALUES 
                        (:bookingId, :firstname, :lastname)';
            $stmt = $this->connection->prepare($sql);


            foreach ($attendees as $attendee)
            {
                $stmt->executeStatement([
                    'bookingId' => $bookingId,
                    'firstname' => $attendee['firstname'],
                    'lastname' => $attendee['lastname'],
                ]);
            }

            return $this->connection->commit() ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to store new booking attendees: ' . $error->getMessage(),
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
    public function updateStatus(string $paymentId, $status): bool
    {
        try
        {
            $sql = 'UPDATE tbl_booking
                    SET status = :status
                    WHERE stripe_payment_id = :paymentId';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('paymentId', $paymentId);
            $stmt->bindValue('status', $status);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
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
}
