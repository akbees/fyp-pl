<?php

namespace App\Service;

use \Exception;
use App\Service\BookingService;
use App\Service\UserService;
use Psr\Log\LoggerInterface;
use Stripe\PaymentIntent;
use Stripe\Webhook;
use Stripe\Stripe;

/**
 * service to handle stripe transactions
 */
class StripeService
{
    public function __construct(
        private string $stripeSecretKey,
        private UserService $userService,
        private BookingService $bookingService,
        private LoggerInterface $logger,
    )
    {
        // config stripe secret key 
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
    public function createPaymentIntent(array $bookingData): array
    {
        try
        {
            $user = $this->userService->getJWTTokenUser();

            // convert amount value to cents, rs 1 mur = 100 cents
            $amountInCents = $bookingData['totalCost'] * 100;

            // start stripe payment -> create payment intent
            $paymentIntent = PaymentIntent::create([
                'amount' => $amountInCents,
                'currency' => 'mur',
                'payment_method_types' => ['card'],
                'metadata' => [
                    'ticket' => $bookingData['ticketId'],
                    'email' => $user['email'],
                    'qty' => $bookingData["quantity"]
                ],
            ]);

            $newBooking = [
                'userId' => $user['id'],
                'ticketId' => $bookingData['ticketId'],
                'stripePaymentId' => $paymentIntent->id,
                'quantity' => $bookingData['quantity'],
                'totalCost' => $bookingData['totalCost'],
                'attendees' => $bookingData['attendees'],
            ];

            $booked = $this->bookingService->createBooking($newBooking);

            if ($booked)
            {
                return [
                    'error' => false,
                    'data' => $paymentIntent,
                ];
            }

            return [
                'error' => true,
                'message' => 'booking failed',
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

    /**
     * handle stripe request to webhook
     * @param string $payload the request body in string format
     * @param string $sigHeader stripe signature from the request header 
     * @return bool
     */
    function webhookHandler(string $payload, string $sigHeader)
    {
        try
        {
            $webhookSecret =  $_ENV['STRIPE_WEBHOOK_SECRET'];
            // validate request from stripe using strip webhook secret key
            // and request header signature
            $event = Webhook::constructEvent(
                $payload,
                $sigHeader,
                $webhookSecret
            );

            // get PaymentIntent object
            $paymentIntent = $event->data->object;

            if ($event->type === 'payment_intent.succeeded')
            {
                // handle success booking
                $this->bookingService->confirmBooking($paymentIntent);
            }

            if ($event->type === 'payment_intent.payment_failed')
            {
                // handle failed booking
                return $this->bookingService->abortBooking($paymentIntent);
            }

            return true;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'stripe webhook failed to handle request: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return false;
        }
    }
}
