<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\MyEventService;

final class MyEventController extends AbstractController
{
    public function __construct(private MyEventService $myEventService)
    {
    }

    #[Route('/event/type', methods: ['GET'], name: 'event_type_list')]
    public function eventTypeList(): JsonResponse
    {
        $result = $this->myEventService->getEventTypeList();

        if ($result['error'])
        {
            return $this->json(
                ['data' => $result['message']],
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
        $result = $this->myEventService->createEvent($reqData);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/my-event', methods: ['GET'], name: 'event_list')]
    public function getEventList(Request $request): JsonResponse
    {
        $result = $this->myEventService->getOrganizerEventList();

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

    #[Route('/my-event/{eventId}', methods: ['GET'], name: 'my_event_id')]
    public function getEvent(string $eventId): JsonResponse
    {
        $result = $this->myEventService->getEventById((int)$eventId);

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
        $result = $this->myEventService->updateEvent($reqData);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }
}
