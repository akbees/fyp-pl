<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\UserService;

final class UserController extends AbstractController
{
    public function __construct(private UserService $userService)
    {
    }

    #[Route('/user', methods: ['GET'], name: 'user_list')]
    public function index(): JsonResponse
    {
        $result = $this->userService->getAllUser();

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

    #[Route('/user/current', methods: ['GET'], name: 'user_get_current')]
    public function getUserData(): JsonResponse
    {
        $result = $this->userService->getUserData();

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

    #[Route('/user/{id}', methods: ['GET'], name: 'user_by_id')]
    public function getUserById(int $id): JsonResponse
    {
        $result = $this->userService->getUserById($id);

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

    #[Route('/register/member', methods: ['POST'], name: 'user_new_member')]
    public function addNewMember(Request $request): JsonResponse
    {
        $newUser = json_decode($request->getContent(), true);
        $newUser['roleId'] = 3; // 3 for member role id
        $result = $this->userService->addNewUser($newUser);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/register/organizer', methods: ['POST'], name: 'user_new_organizer')]
    public function addNewOrganizer(Request $request): JsonResponse
    {
        $newUser = json_decode($request->getContent(), true);
        $newUser['roleId'] = 2; // 2 for organizer role id
        $result = $this->userService->addNewUser($newUser);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/user/edit', methods: ['POST'], name: 'user_update')]
    public function updateUser(Request $request): JsonResponse
    {
        $newData = json_decode($request->getContent(), true);
        $result = $this->userService->updateUser($newData);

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

    #[Route('/user/status-update', methods: ['POST'], name: 'user_status-update')]
    public function switchUserStatus(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $result = $this->userService->switchUserStatus(
            $data['userId'],
            $data['isActive']
        );

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/user/remove/{id}', methods: ['GET'], name: 'user_remove')]
    public function removeUser(int $id): JsonResponse
    {
        $result = $this->userService->removeUser($id);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/user/deactivate/{id}', methods: ['GET'], name: 'user_set_inactive')]
    public function removeUserReq(int $id): JsonResponse
    {
        $result = $this->userService->setInActive($id);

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
