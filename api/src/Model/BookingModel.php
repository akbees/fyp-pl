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
     * register new payment intent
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
                'failed to register new payment intent: ' . $error->getMessage(),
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
     * register new booking attendees
     * @param int $bookingId the booking id
     * @param array $attendees list of other attendees of a booking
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
                'failed to register new booking attendees: ' . $error->getMessage(),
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
     * @param int $bookingId the id of the booking to be updated
     * @param string $status the booking new status
     * @return bool true on success and false on failure
     */
    public function updateStatus(int $bookingId, string $status): bool
    {
        try
        {
            $sql = 'UPDATE tbl_booking
                    SET status = :status
                    WHERE id = :bookingId';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('bookingId', $bookingId);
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

    /**
     * store QR Code
     * @param int $bookingId hold the booking id
     * @param string $qrCode hold the QR Code in base64 format
     * @return bool true on success and false on failure
     */
    public function addQRcode(int $bookingId, string $qrCode): bool
    {
        try
        {
            $sql = 'INSERT INTO tbl_qrcode (booking_id, qr_code)
                    VALUES (:bookingId, :qrCode)';

            $stmt = $this->connection->prepare($sql);

            $stmt->bindValue('bookingId', $bookingId);
            $stmt->bindValue('qrCode', $qrCode);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to save QR Code: ' . $error->getMessage(),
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
     * get booking data by stripe payment id
     * @param string $stripePaymentId hold id of the strip payment id
     * @return array
     */
    public function getBookingByPaymentId(string $paymentId): array
    {
        try
        {
            $sql = 'SELECT t1.id AS bookingId, t1.user_id AS userId, t1.quantity, 
                    t1.total_cost AS totalCost, t1.status,  
                    t2.firstname, t2.lastname, t2.email as userEmail,
                    t3.ticket_type AS ticketType,
                    t4.title, t4.date, t4.address
                    FROM tbl_booking AS t1
                    INNER JOIN tbl_user AS t2 ON t1.user_id = t2.id
                    INNER JOIN tbl_ticket_type AS t3 ON t1.ticket_id = t3.id
                    INNER JOIN tbl_event AS t4 ON t3.event_id = t4.id
                    WHERE t1.stripe_payment_id = :paymentId';

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('paymentId', $paymentId);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch booking by stripe payment id: ' . $error->getMessage(),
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


    /**
     * get booked event list by user id
     * @param int $userId hold id of the user
     * @return array
     */
    public function getBookingList(int $userId): array
    {
        try
        {
            $sql = "SELECT t1.id, t1.quantity, t1.status,
                    t2.ticket_type AS ticketType, t3.title, t3.date
                    FROM tbl_booking AS t1
                    INNER JOIN tbl_ticket_type AS t2 ON t1.ticket_id = t2.id
                    INNER JOIN tbl_event AS t3 ON t2.event_id = t3.id
                    WHERE t1.user_id = :userId";

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('userId', $userId);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch booking list by user id: ' . $error->getMessage(),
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

    /**
     * get booking data by id
     * @param int $bookingId hold id of the booking
     * @return array
     */
    public function getBookingById(int $bookingId): array
    {
        try
        {
            $sql = "SELECT t1.id, t1.ticket_id AS ticketId, t1.quantity, 
                    t1.total_cost AS totalCost, t1.status,
                    t2.ticket_type AS ticketType, t2.ticket_price AS ticketPrice,
                    t3.title, t3.address, t3.location, t3.date,
                    t4.qr_code AS qrCode
                    FROM tbl_booking AS t1
                    INNER JOIN tbl_ticket_type AS t2 ON t1.ticket_id = t2.id
                    INNER JOIN tbl_event AS t3 ON t2.event_id = t3.id
                    INNER JOIN tbl_qrcode AS t4 ON t1.id = t4.booking_id
                    WHERE t1.id = :id";

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $bookingId);
            $booking = $stmt->executeQuery()->fetchAssociative();

            $attendees = $this->getBookingAttendees($bookingId);
            $booking['attendees'] = $attendees;

            return $booking;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch booking by id: ' . $error->getMessage(),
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

    /**
     * get booked ticket data by booking id
     * @param int $bookingId hold id of the booking
     * @return array
     */
    public function getTicketByBookingId(int $bookingId): array
    {
        try
        {
            $sql = "SELECT t1.id AS bookingId, t1.ticket_id AS ticketId, t1.quantity, 
                        t1.total_cost AS totalCost, t1.status, 
                        CONCAT(t2.firstname, ' ',  t2.lastname) AS ticketHolder,
                        t3.event_id AS eventId, t3.ticket_type AS ticketType, 
                        t3.ticket_price AS ticketPrice
                    FROM tbl_booking AS t1
                    INNER JOIN tbl_user AS t2
                    ON t2.id = t1.user_id
                    INNER JOIN tbl_ticket_type AS t3
                    ON t3.id = t1.ticket_id
                    WHERE t1.id =:id";

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $bookingId);
            $ticketData = $stmt->executeQuery()->fetchAssociative();

            $attendees = $this->getBookingAttendees($bookingId);
            $ticketData['attendees'] = $attendees;

            return $ticketData;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch ticket data by booking id: ' . $error->getMessage(),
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

    /**
     * get booking attendees list by booking id
     * @param int $id hold id of the booking
     * @return array
     */
    public function getBookingAttendees(int $bookingId): array
    {
        try
        {
            $sql = "SELECT id, firstname, lastname
                    FROM tbl_attendee
                    WHERE booking_id = :bookingId";

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('bookingId', $bookingId);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch booking attendees list: ' . $error->getMessage(),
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
