<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\EventService;
use App\Service\BookingService;;

final class EventController extends AbstractController
{
    public function __construct(
        private EventService $eventService,
        private BookingService $bookingService
    )
    {
    }

    #[Route('/event', methods: ['GET'], name: 'event_list')]
    public function getEventList(Request $request): JsonResponse
    {
        $result = $this->eventService->getEventList();

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200

        );
    }

    #[Route('/event/type', methods: ['GET'], name: 'event_type_list')]
    public function eventTypeList(): JsonResponse
    {
        $result = $this->eventService->getEventTypeList();

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200
        );
    }

    #[Route('/event/type{id}', methods: ['GET'], name: 'event_type_id')]
    public function eventTypeById(int $id): JsonResponse
    {
        $result = $this->eventService->getEventTypeById($id);

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200
        );
    }

    #[Route('/event-type/add', methods: ['POST'], name: 'event_type_create')]
    public function createEventType(Request $request): JsonResponse
    {
        $reqData = json_decode($request->getContent(), true);
        $result = $this->eventService->AddEventType($reqData);

        return $this->json(
            ['message' => $result['message']],
            $result['error'] ? 500 : 200
        );
    }

    #[Route('/event-type/update/{id}', methods: ['POST'], name: 'event_type_update')]
    public function updateEventType(int $id, Request $request): JsonResponse
    {
        $reqData = json_decode($request->getContent(), true);
        $result = $this->eventService->updateEventType($id, $reqData);

        return $this->json(
            ['message' => $result['message']],
            $result['error'] ? 500 : 200
        );
    }

    #[Route('/event-type/delete/{id}', methods: ['GET'], name: 'event_type_drop')]
    public function dropEventType(int $id): JsonResponse
    {
        $result = $this->eventService->dropEventType($id);

        return $this->json(
            ['message' => $result['message']],
            $result['error'] ? 500 : 200
        );
    }

    #[Route('/event/ticket/{eventId}', methods: ['GET'], name: 'event_ticket_list')]
    public function eventTicketList(string $eventId): JsonResponse
    {
        $result = $this->eventService->getEventTicketList((int)$eventId);

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200
        );
    }

    #[Route('/event/{eventId}', methods: ['GET'], name: 'event_id')]
    public function getEvent(string $eventId): JsonResponse
    {
        $result = $this->eventService->getEventById((int)$eventId);

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200

        );
    }

    #[Route('/my-event/add', methods: ['POST'], name: 'create_event')]
    public function create(Request $request): JsonResponse
    {
        $reqData = json_decode($request->getContent(), true);
        $result = $this->eventService->createEvent($reqData);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/my-event', methods: ['GET'], name: 'my_event_list')]
    public function getMyEventList(Request $request): JsonResponse
    {
        $result = $this->eventService->getOrganizerEventList();

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200

        );
    }

    #[Route('/my-event/update', methods: ['POST'], name: 'update_event')]
    public function update(Request $request): JsonResponse
    {
        $reqData = json_decode($request->getContent(), true);
        $result = $this->eventService->updateEvent($reqData);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/my-event/ticket/{bookingId}', methods: ['GET'], name: 'my_event_ticket')]
    public function getTicketByBookingId(string $bookingId): JsonResponse
    {
        $result = $this->bookingService->getTicketByBookingId($bookingId);

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            $result['data'],
            200
        );
    }
}
