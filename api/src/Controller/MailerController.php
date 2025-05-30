<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use App\Service\MailerService;

final class MailerController extends AbstractController
{
    public function __construct(private MailerService $mailerService)
    {
    }

    #[Route('/testmailer', methods: ['GET'], name: 'test_mailer')]
    public function index(): JsonResponse
    {
        $this->mailerService->sendMail();

        return $this->json(
            ['message' => "check your mailbox"],
            200
        );
    }
}
