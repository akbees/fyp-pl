<?php

namespace App\Controller;

use App\Service\StripeService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

// https://docs.stripe.com/stripe-cli
// https: //docs.stripe.com/webhooks#verify-webhook-signatures-with-official-libraries
// https://docs.stripe.com/webhooks#local-listener
final class StripeWebHookController extends AbstractController
{
    public function __construct(private StripeService $stripeService)
    {
    }

    #[Route('/webhook', methods: ['POST'], name: 'webhook_handler')]
    public function webhookHandler(Request $request): JsonResponse
    {
        $payload = $request->getContent();
        $sigHeader  = $request->headers->get('stripe-signature');

        $this->stripeService->webhookHandler($payload, $sigHeader);

        return $this->json(
            ['status' => 'ok'],
            200
        );
    }
}
