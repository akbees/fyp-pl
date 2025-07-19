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
class MyEventService
{
    public function __construct(
        private LoggerInterface $logger,
        private UserService $userService,
        private EventModel $eventModel
    )
    {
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
            $loggedInUser = $this->userService->getLoggedInUser()['data'];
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
}
