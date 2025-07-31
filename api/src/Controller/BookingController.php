<?php

namespace App\Controller;

use App\Service\StripeService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

final class BookingController extends AbstractController
{
    public function __construct(private StripeService $stripeService)
    {
    }

    #[Route('/book/create', methods: ['POST'], name: 'book_create')]
    public function createBooking(Request $request): JsonResponse
    {
        $bookingData = json_decode($request->getContent(), true);
        $result = $this->stripeService->createPaymentIntent($bookingData);

        if ($result['error'])
        {
            return $this->json(
                ['message' => $result['message']],
                500
            );
        }

        return $this->json(
            ['paymentIntent' => $result['data']],
            200
        );
    }

    // create success and failde handler
}
