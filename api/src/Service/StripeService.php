<?php

namespace App\Service;

use Stripe\Stripe;
use Stripe\PaymentIntent;
use Psr\Log\LoggerInterface;
use \Exception;

class StripeService
{
    public function __construct(
        private string $stripeSecretKey,
        private UserService $userService,
        private LoggerInterface $logger,
    )
    {
        Stripe::setApiKey($stripeSecretKey);
    }

    /**
     * create booking intent
     * @param array $bookingData hold event booking data
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data return client secret to perform payment
     */
    function createPaymentIntent(array $bookingData): array
    {
        try
        {
            $user = $this->userService->getJWTTokenUser();

            // convert amount value to cents, rs 1 mur = 100 cents
            $amount = 800 * 100;

            // start stripe payment -> create payment intent
            $paymentIntent =  PaymentIntent::create([
                // 'amount' => $bookingData['totalCost'],
                'amount' => $amount,
                'currency' => 'mur',
                'payment_method_types' => ['card'],
                'metadata' => [
                    'ticketId' => $bookingData['ticketId'],
                    'email' => $user['email'],  //replaced with booking Id
                ],
            ]);

            return [
                'error' => false,
                'data' => $paymentIntent,
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to create payment intent: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }
}
