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

    #[Route('/user/{id}', methods: ['GET'], name: 'user_get_single')]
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

    #[Route('/user/register', methods: ['POST'], name: 'user_add_new')]
    public function addNewUser(Request $request): JsonResponse
    {
        $newUser = json_decode($request->getContent(), true);
        $result = $this->userService->addNewUser($newUser);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/user/{id}/edit', methods: ['POST'], name: 'user_update')]
    public function updateUser(int $id, Request $request): JsonResponse
    {
        $newData = json_decode($request->getContent(), true);
        $result = $this->userService->updateUser($id, $newData);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/user/{id}/delete', methods: ['GET'], name: 'user_remove')]
    public function removeUser(int $id): JsonResponse
    {
        $result = $this->userService->removeUser($id);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/user/reset-password', methods: ['POST'], name: 'user_reset_password')]
    public function resetPassword(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $result = $this->userService->resetPassword($data["email"], $data["password"]);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }
}
