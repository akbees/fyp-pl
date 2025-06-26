<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\OTPService;

final class AuthController extends AbstractController
{
    public function __construct(private OTPService $otpService)
    {
    }

    #[Route('/auth/otp', methods: ['POST'], name: 'otp_auth')]
    public function sendOTP(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $result = $this->otpService->sentOTP($data["email"]);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/auth/otp/verify', methods: ['POST'], name: 'verify_otp_auth')]
    public function checkOTP(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $result = $this->otpService->checkOTP($data["email"], $data["otp"]);

        return $this->json(
            ['data' => $result['data']],
            ($result['error']) ? 500 : 200
        );
    }
}
