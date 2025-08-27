<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\AdminService;

final class AdminController extends AbstractController
{
    public function __construct(private AdminService $adminService)
    {
    }


    #[Route('admin/dashboard', methods: ['GET'], name: 'admin_dashboard')]
    public function getDashboardStats(): JsonResponse
    {
        $result = $this->adminService->getDashboardStat();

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
