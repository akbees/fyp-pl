<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\SmsService;

final class SmsController extends AbstractController
{
    public function __construct(private SmsService $smsService)
    {
    }

    #[Route('/sms', methods: ['GET'], name: 'test_sms')]
    public function index(): JsonResponse
    {
        $result = $this->smsService->sendSMS();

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
