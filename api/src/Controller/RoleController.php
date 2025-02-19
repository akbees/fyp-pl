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
        return $this->json(
            json_encode($this->roleService->getAllRole()),
            200
        );
    }

    #[Route('/role/{id}', methods: ['GET'], name: 'role_get_single')]
    public function getRoleById(int $id): JsonResponse
    {
        return $this->json(
            json_encode($this->roleService->getRoleById($id)),
            200
        );
    }

    #[Route('/role/add', methods: ['POST'], name: 'role_add_new')]
    public function addNewRole(Request $request): JsonResponse
    {
        $newRole = json_decode($request->getContent(), true);

        return $this->json(
            json_encode($this->roleService->addNewRole($newRole)),
            200
        );
    }

    #[Route('/role/update/{id}', methods: ['POST'], name: 'role_update')]
    public function updateRole(int $id, Request $request): JsonResponse
    {
        $newData = json_decode($request->getContent(), true);

        return $this->json(
            json_encode($this->roleService->updateRole($id, $newData)),
            200
        );
    }

    #[Route('/role/remove/{id}', methods: ['GET'], name: 'role_remove')]
    public function removeRole(int $id): JsonResponse
    {
        return $this->json(
            json_encode($this->roleService->removeRole($id)),
            200
        );
    }
}
