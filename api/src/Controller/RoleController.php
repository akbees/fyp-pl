<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\RoleService;

final class RoleController extends AbstractController
{
    public function __construct(private RoleService $roleService)
    {
    }
    #[Route('/role', methods: ['GET'], name: 'app_role')]
    public function index(): JsonResponse
    {
        return $this->json(
            json_encode($this->roleService->getAllRole()),
            200
        );
    }
}
