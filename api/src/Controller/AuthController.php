<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\OTPService;
use App\Service\UserService;

final class AuthController extends AbstractController
{
    public function __construct(
        private UserService $userService
    )
    {
    }

    #[Route('/auth/otp', methods: ['POST'], name: 'otp_auth')]
    public function sendOTP(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $result = $this->userService->sentOTP($data["email"]);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/auth/otp/verify', methods: ['POST'], name: 'verify_otp_auth')]
    public function checkOTP(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $result = $this->userService->checkOTP($data["email"], $data["otp"]);

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }

    #[Route('/auth/reset_password', methods: ['POST'], name: 'user_reset_password')]
    public function resetPassword(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $result = $this->userService->resetPassword(
            $data["password"],
            $data["email"],
            $data["otp"]
        );

        return $this->json(
            ['message' => $result['message']],
            ($result['error']) ? 500 : 200
        );
    }
}
