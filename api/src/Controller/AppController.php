<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\AppService;

final class AppController extends AbstractController
{
    public function __construct(private AppService $appService)
    {
    }


    #[Route('/message', methods: ['POST'], name: 'contact_us')]
    public function contactAdmin(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $result = $this->appService->sendMailToAdmin($data);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }
}
