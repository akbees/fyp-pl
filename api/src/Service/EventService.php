<?php

namespace App\Service;

use App\Model\EventModel;
use App\Service\UserService;
use Psr\Log\LoggerInterface;
use DateTimeZone;
use DateTime;
use \Exception;

/**
 * service to connect with model and serve controller for handling request on my-event
 */
class EventService
{
    public function __construct(
        private LoggerInterface $logger,
        private UserService $userService,
        private EventModel $eventModel
    )
    {
    }

    /**
     * get list of event
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event
     */
    public function getEventList(): array
    {
        try
        {
            $list = $this->eventModel->getEventList();

            if (!empty($list))
            {
                return [
                    'error' => false,
                    'data' => $list
                ];
            }

            return [
                'error' => true,
                'message' => "Event list not found"
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve list of events: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get list of event type
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event type
     */
    public function getEventTypeList(): array
    {
        try
        {
            $list = $this->eventModel->getEventTypeList();
            return [
                'error' => false,
                'data' => $list
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve event types: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get event type by id
     * @param int $id the id of the event type
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return event type data
     */
    public function getEventTypeById(int $id): array
    {
        try
        {
            $result = $this->eventModel->getEventTypeById($id);
            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => "Event type not found"
                ];
            }

            return [
                'error' => false,
                'data' => $result
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve event type by id: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
            ];
        }
    }

    /**
     * add new event type
     * @return array 
     * return array key error return bool
     * return array key message define error
     */
    public function addEventType($newData): array
    {
        try
        {
            $result = $this->eventModel->addEventType($newData);

            if ($result)
            {
                return [
                    'error' => false,
                    'message' => 'new event type added successfully'
                ];
            }

            return [
                'error' => true,
                'message' => 'internal server error occurred'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to add new event types: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
            ];
        }
    }

    /**
     * update new event type
     * @param int $id hold the id of the event type
     * @param array $newData hold the new data of the event type
     * @return array 
     * return array key error return bool
     * return array key message define error
     */
    public function updateEventType(int $id, array $newData): array
    {
        try
        {
            $result = $this->eventModel->updateEventType($id, $newData);

            if ($result)
            {
                return [
                    'error' => false,
                    'message' => 'Event type updated successfully'
                ];
            }

            return [
                'error' => true,
                'message' => 'internal server error occurred'
            ];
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

            return [
                'error' => true,
                'message' => 'Internal server error!',
            ];
        }
    }

    /**
     * delete event type
     * @param $id the event type id
     * @return array 
     * return array key error return bool
     * return array key message define error
     */
    public function dropEventType($id): array
    {
        try
        {
            $result = $this->eventModel->dropEventType($id);

            if ($result)
            {
                return [
                    'error' => false,
                    'message' => 'Event type deleted successfully'
                ];
            }

            return [
                'error' => true,
                'message' => 'internal server error occurred'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to drop event type: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
            ];
        }
    }

    /**
     * get event ticket By Id
     * @param int $ticketId the ticket id
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event type
     */
    public function getTicketById($ticketId): array
    {
        try
        {
            $ticket = $this->eventModel->getTicketById($ticketId);
            return [
                'error' => false,
                'data' => $ticket
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve event ticket by id: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get list of event ticket
     * @param int $eventId the id of the event
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event type
     */
    public function getEventTicketList(int $eventId): array
    {
        try
        {
            $list = $this->eventModel->getEventTicketList($eventId);
            return [
                'error' => false,
                'data' => $list
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve event ticket list: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * create new event
     * @param array $newEvent hold the data of the new event
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function createEvent(array $newEvent)
    {
        try
        {
            $loggedInUser = $this->userService->getJWTTokenUser();
            $datetime = new DateTime(
                $newEvent['date'] . ' ' . $newEvent['time'],
                new DateTimeZone('GMT+4')
            );
            $newEvent['timestamp'] = $datetime->format('Y-m-d H:i:s');
            $isEventCreated = $this->eventModel->addEvent($loggedInUser['id'], $newEvent);

            if ($isEventCreated)
            {
                return [
                    'error' => false,
                    'message' => 'New Event created successfully'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to create new event!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to create new event: ' . $error->getMessage(),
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

    /**
     * get organizer's list of event
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event
     */
    public function getOrganizerEventList(): array
    {
        try
        {
            // get organizer's user id
            $loggedInUser = $this->userService->getJWTTokenUser();
            $list = $this->eventModel->getOrganizerEventList($loggedInUser["id"]);

            if (!empty($list))
            {
                return [
                    'error' => false,
                    'data' => $list
                ];
            }

            return [
                'error' => true,
                'message' => "Event list not found"
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve list of events: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get event data by id
     * @param int $eventId the id of the event
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event
     */
    public function getEventById(int $eventId): array
    {
        try
        {
            $event = $this->eventModel->getEventById($eventId);

            if (!empty($event['id']))
            {
                return [
                    'error' => false,
                    'data' => $event
                ];
            }

            return [
                'error' => true,
                'message' => "Event not found"
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve event: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * update event data
     * @param array $newData hold the new data of the event
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function updateEvent(array $newData)
    {
        try
        {
            // get organizer's user id
            $loggedInUser = $this->userService->getJWTTokenUser();
            if ($loggedInUser['id'] !== $newData['userId'])
            {
                return [
                    'error' => true,
                    'message' => 'User do not have permission to update this event'
                ];
            }

            $datetime = new DateTime(
                $newData['date'] . ' ' . $newData['time'],
                new DateTimeZone('GMT+4')
            );
            $newData['timestamp'] = $datetime->format('Y-m-d H:i:s');
            $isEventUpdated = $this->eventModel->updateEvent($newData);

            if ($isEventUpdated)
            {
                return [
                    'error' => false,
                    'message' => 'Event update successfully'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to update event!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update event data: ' . $error->getMessage(),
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

    /**
     * update event ticket quantity
     * @param int $ticketId the ticket id
     * @param int $quantity no of ticket booked
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function updateTicketQuantity(int $ticketId, int $quantity)
    {
        try
        {
            $ticket = $this->getTicketById($ticketId);
            $newQty = $ticket["data"]["quantity"] - $quantity;
            $isEventTicketUpdated = $this->eventModel->updateTicketQuantity(
                $ticketId,
                $newQty
            );

            if ($isEventTicketUpdated)
            {
                return [
                    'error' => false,
                    'message' => 'Ticket quantity update successfully'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to update quantity!'
            ];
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

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }
}
