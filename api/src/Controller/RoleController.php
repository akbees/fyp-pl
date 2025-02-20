<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\RoleService;

final class RoleController extends AbstractController
{
    public function __construct(private RoleService $roleService) {}

    #[Route('/role', methods: ['GET'], name: 'role_list')]
    public function index(): JsonResponse
    {
        $result = $this->roleService->getAllRole();

        if ($result['error']) {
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

    #[Route('/role/{id}', methods: ['GET'], name: 'role_get_single')]
    public function getRoleById(int $id): JsonResponse
    {
        $result = $this->roleService->getRoleById($id);

        if ($result['error']) {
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

    #[Route('/role/add', methods: ['POST'], name: 'role_add_new')]
    public function addNewRole(Request $request): JsonResponse
    {
        $newRole = json_decode($request->getContent(), true);
        $result = $this->roleService->addNewRole($newRole);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/role/update/{id}', methods: ['POST'], name: 'role_update')]
    public function updateRole(int $id, Request $request): JsonResponse
    {
        $newData = json_decode($request->getContent(), true);
        $result = $this->roleService->updateRole($id, $newData);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/role/remove/{id}', methods: ['GET'], name: 'role_remove')]
    public function removeRole(int $id): JsonResponse
    {
        $result = $this->roleService->removeRole($id);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }
}
