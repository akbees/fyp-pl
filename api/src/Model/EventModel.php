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
     * fetch event list
     * @return array 
     * on success return array
     * on failure return empty array
     */
    public function getEventList(): array
    {
        try
        {
            $sql = 'SELECT t1.id, t1.title, t1.address, t1.date, t1.banner, 
                    t2.event_type AS type
	                FROM tbl_event AS t1
                    INNER JOIN tbl_event_type AS t2
                    ON t1.event_type =  t2.id
                    WHERE t1.status = 1
                    ORDER BY date';
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch organzier\'s event list: ' . $error->getMessage(),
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

            return (!empty($result)) ? $result : [];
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
     * fetch event type by id
     * @param int $id the id of the event type
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getEventTypeById(int $id): array
    {
        try
        {
            $sql = 'SELECT id, event_type as type, event_type_desc as description 
                    FROM tbl_event_type
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch event type by id: ' . $error->getMessage(),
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
     * add new event type
     * @param array $newEvenType hold the data of the new event type
     * @return bool true on success and false on failure
     */
    public function addEventType(array $newEventType): bool
    {
        try
        {
            $sql = 'INSERT INTO tbl_event_type
                    (event_type, event_type_desc)
                    VALUES 
                    (:type, :description)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('type', $newEventType['type']);
            $stmt->bindValue('description', $newEventType['description']);

            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to add new event type: ' . $error->getMessage(),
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
     * update event type
     * @param int $id hold the id of the event type
     * @param array $newData hold the new data of the event type
     * @return bool true on success and false on failure
     */
    public function updateEventType(int $id, array $newData): bool
    {
        try
        {
            $sql = 'UPDATE tbl_event_type
                    SET event_type = :type,
                        event_type_desc = :description
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->bindValue('type', $newData['type']);
            $stmt->bindValue('description', $newData['description']);

            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update event type: ' . $error->getMessage(),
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
     * delete event type by id
     * @param int $id hold the id of the event type
     * @return bool true on success and false on failure
     */
    public function dropEventType(int $id): bool
    {
        try
        {
            $sql = 'DELETE FROM tbl_event_type WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to delete event type: ' . $error->getMessage(),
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
     * fetch event ticket by id
     * @param int $ticketId this ticket id
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getTicketById($ticketId): array
    {
        try
        {
            $sql = 'SELECT id, event_id as eventId, ticket_type as ticketType, ticket_price as ticketPrice, quantity FROM tbl_ticket_type
                    WHERE id = :ticketId';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('ticketId', $ticketId);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch event ticket by id: ' . $error->getMessage(),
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
     * fetch list of event ticket
     * @param int $eventId the id of the event
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getEventTicketList(int $eventId): array
    {
        try
        {
            $sql = 'SELECT id, event_id as eventId, ticket_type as ticketType,
                            ticket_price as price, quantity
                    FROM tbl_ticket_type as t1
                    WHERE t1.event_id = :eventId';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('eventId', $eventId);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch event ticket list: ' . $error->getMessage(),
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
                    (user_id, title, address, location, date, capacity, banner, event_desc, event_type, status)
                    VALUES 
                    (:userId, :title, :address, :location, :datetime, :capacity, :banner, :description, :type, :status)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('userId', $userId);
            $stmt->bindValue('title', $newEvent['title']);
            $stmt->bindValue('address', $newEvent['address']);
            $stmt->bindValue('location', json_encode($newEvent['location']));
            $stmt->bindValue('datetime', $newEvent['timestamp']);
            $stmt->bindValue('capacity', $newEvent['capacity']);
            $stmt->bindValue('banner', $newEvent['banner']);
            $stmt->bindValue('description', $newEvent['description']);
            $stmt->bindValue('type', $newEvent['type']);
            $stmt->bindValue('status', 0);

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
                    'eventId' => $eventId,
                    'type' => $ticket['ticketType'],
                    'price' => $ticket['price'],
                    'quantity' => $ticket['quantity'],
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

    /**
     * fetch organizer's event list
     * @return array 
     * on success return array
     * on failure return empty array
     */
    public function getOrganizerEventList(int $orgUserId): array
    {
        try
        {
            $sql = 'SELECT t1.id, t1.title, t1.address, t1.date, t1.banner, 
                    t2.event_type AS type
	                FROM tbl_event AS t1
                    INNER JOIN tbl_event_type AS t2
                    ON t1.event_type =  t2.id
                    WHERE t1.user_id = :orgUserId
                    ORDER BY date';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('orgUserId', $orgUserId);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch organzier\'s event list: ' . $error->getMessage(),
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
     * fetch event by event id
     * @param int $eventId the id of the event
     * @return array 
     * on success return array
     * on failure return empty array
     */
    public function getEventById($eventId): array
    {
        try
        {
            $sql = 'SELECT t1.id, t1.user_id AS userId, t1.title, t1.status, t1.address, t1.location, t1.date, t1.capacity, t1.banner, t1.event_desc AS description , t2.event_type AS type
                FROM tbl_event AS t1
                INNER JOIN tbl_event_type AS t2
                ON t1.event_type =  t2.id
                WHERE t1.id = :eventId';

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('eventId', $eventId);

            $event = $stmt->executeQuery()->fetchAssociative();
            $tickets = $this->getTicketList((int)$eventId);

            $event['tickets'] = $tickets;
            $event['location'] = json_decode($event['location']);


            return (!empty($event['id']) && !empty($tickets)) ? $event : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch event: ' . $error->getMessage(),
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
     * fetch ticket list for event by event id
     * @param int $eventId the id of the event
     * @return array 
     * on success return array
     * on failure return empty array
     */
    public function getTicketList(int $eventId): array
    {
        try
        {
            $sql = 'SELECT t1.id AS ticketId, t1.ticket_type AS ticketType, 
                            t1.ticket_price AS price, t1.quantity 
                    FROM tbl_ticket_type AS t1 
                    WHERE event_id = :eventId';

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('eventId', $eventId);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (!empty($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch event tickets: ' . $error->getMessage(),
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
     * update event data
     * @param array $newData hold the new data of the event
     * @return bool true on success and false on failure
     */
    public function updateEvent(array $newData): bool
    {
        try
        {
            $sql = 'UPDATE tbl_event
                    SET title = :title,
                        status = :status,
                        event_type = :eventType,
                        date = :datetime,
                        address = :address,
                        location = :location,
                        capacity = :capacity,
                        banner = :banner,
                        event_desc = :description
                    WHERE id = :id';

            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $newData['id']);
            $stmt->bindValue('title', $newData['title']);
            $stmt->bindValue('status', (int)$newData['status']);
            $stmt->bindValue('eventType', $newData['type']);
            $stmt->bindValue('datetime', $newData['timestamp']);
            $stmt->bindValue('address', $newData['address']);
            $stmt->bindValue('location', json_encode($newData['location']));
            $stmt->bindValue('capacity', $newData['capacity']);
            $stmt->bindValue('banner', $newData['banner']);
            $stmt->bindValue('description', $newData['description']);

            $stmt->executeStatement();

            return $this->updateEventTicketList(
                $newData['id'],
                $newData['tickets']
            );
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update event: ' . $error->getMessage(),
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
     * update event's ticket data
     * @param int $eventId hold the id of the event
     * @param array $newData hold the new ticket data of the event
     * @return bool true on success and false on failure
     */
    public function updateEventTicketList(int $eventId, array $newData): bool
    {

        try
        {
            $this->connection->beginTransaction();
            $sql = 'UPDATE tbl_ticket_type
                    SET ticket_type = :ticketType,
                    ticket_price = :price,
                    quantity = :quantity
                    WHERE id = :id AND event_id = :eventId';
            $stmt = $this->connection->prepare($sql);

            foreach ($newData as $ticket)
            {
                $stmt->executeStatement([
                    'eventId' => $eventId,
                    'id' => $ticket['ticketId'],
                    'ticketType' => $ticket['ticketType'],
                    'price' => $ticket['price'],
                    'quantity' => $ticket['quantity'],
                ]);
            }

            return $this->connection->commit() ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update event tickets: ' . $error->getMessage(),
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
     * update event's ticket quantity
     * @param int $ticketId the ticket id
     * @param int $quantity no of ticket booked
     * @return bool true on success and false on failure
     */
    public function updateTicketQuantity(int $ticketId, int $quantity): bool
    {
        try
        {
            $this->connection->beginTransaction();
            $sql = 'UPDATE tbl_ticket_type
                    SET quantity = :quantity
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $ticketId);
            $stmt->bindValue('quantity', $quantity);
            $stmt->executeStatement();

            return $this->connection->commit() ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update ticket quantity: ' . $error->getMessage(),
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
