<?php

namespace App\Security;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Http\Authentication\AuthenticationFailureHandlerInterface;
use Symfony\Component\HttpFoundation\Request;
use App\Service\UserService;

class LoginFailureHandler implements AuthenticationFailureHandlerInterface
{
    public function __construct(private UserService $userService)
    {
    }

    public function onAuthenticationFailure(
        Request $request,
        AuthenticationException $exception
    ): JsonResponse
    {
        $credential = json_decode($request->getContent(), true);
        $user = $this->userService->getInActiveUser($credential['username']);

        if (isset($user['data']['isActive']) && !$user['data']['isActive'])
        {
            return new JsonResponse([
                'code' => 401,
                'message' => "inactive account",
            ], JsonResponse::HTTP_UNAUTHORIZED);
        }

        return new JsonResponse([
            'code' => 401,
            'message' => $exception->getMessageKey(),
        ], JsonResponse::HTTP_UNAUTHORIZED);
    }
}
