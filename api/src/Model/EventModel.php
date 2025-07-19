<?php

namespace App\Model;

use Doctrine\DBAL\Connection;
use Exception;
use PDOException;
use Psr\Log\LoggerInterface;

class EventModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * fetch list of event type
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getEventTypeList(): array
    {
        try
        {
            $sql = 'SELECT id, event_type as type, event_type_desc as description FROM tbl_event_type';
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch event types: ' . $error->getMessage(),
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
     * add new event
     * @param array $newEvent hold the data of the new event
     * @return bool true on success and false on failure
     */
    public function addEvent(int $userId, array $newEvent): bool
    {
        try
        {
            $sql = 'INSERT INTO tbl_event
                    (user_id, title, address, location, date, banner, event_desc, event_type)
                    VALUES 
                    (
                    :userId, :title, :address, :location, :datetime, :banner, :description, :type
                    )';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('userId', $userId);
            $stmt->bindValue('title', $newEvent['title']);
            $stmt->bindValue('address', $newEvent['address']);
            $stmt->bindValue('location', $newEvent['location']);
            $stmt->bindValue('datetime', $newEvent['timestamp']);
            $stmt->bindValue('banner', $newEvent['banner']);
            $stmt->bindValue('description', $newEvent['description']);
            $stmt->bindValue('type', $newEvent['type']);

            $affectedRowsCount = $stmt->executeStatement();

            if ($affectedRowsCount > 0)
            {
                $eventId = $this->connection->lastInsertId();

                return $this->storeTickets($eventId, $newEvent['tickets']);
            }

            return false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to store event: ' . $error->getMessage(),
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
     * store tickets for event
     * @param array $tickets hold the list of tickets to be stored
     * @return bool true on success and false on failure
     */
    public function storeTickets(int $eventId, array $tickets): bool
    {
        try
        {
            $this->connection->beginTransaction();
            $sql = 'INSERT INTO tbl_ticket_type
                    (event_id, ticket_type, ticket_price, quantity)
                    VALUES 
                    (:eventId, :type, :price, :quantity)';
            $stmt = $this->connection->prepare($sql);

            foreach ($tickets as $ticket)
            {
                $stmt->executeStatement([
                    ':eventId' => $eventId,
                    ':type' => $ticket['ticketType'],
                    ':price' => $ticket['price'],
                    ':quantity' => $ticket['quantity'],
                ]);
            }

            return $this->connection->commit() ? true : false;
        }
        catch (Exception $error)
        {
            $this->connection->rollBack();
            $this->logger->log(
                500,
                'failed to store tickets: ' . $error->getMessage(),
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
