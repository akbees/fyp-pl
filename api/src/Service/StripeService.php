<?php

namespace App\Service;

use \Exception;
use App\Service\BookingService;
use App\Service\UserService;
use App\Service\EventService;
use App\Service\QRcodeService;
use Psr\Log\LoggerInterface;
use Stripe\PaymentIntent;
use Stripe\Webhook;
use Stripe\Stripe;

class StripeService
{
    public function __construct(
        private string $stripeSecretKey,
        private UserService $userService,
        private BookingService $bookingService,
        private EventService $eventService,
        private QRcodeService $qrCodeService,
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

    function webhookHandler(string $payload, string $sigHeader)
    {
        try
        {
            $webhookSecret =  $_ENV['STRIPE_WEBHOOK_SECRET'];
            $event = Webhook::constructEvent(
                $payload,
                $sigHeader,
                $webhookSecret
            );
            $paymentIntent = $event->data->object;

            if ($event->type === 'payment_intent.succeeded')
            {
                $metaData = $paymentIntent->metadata;
                $ticketId = $metaData->ticket;
                $quantity = $metaData->qty;

                // update event's ticket capacity on payment completed
                $ticketUpdate = $this->eventService->updateTicketQuantity(
                    $ticketId,
                    $quantity
                );

                // update booking status to succeeded
                $statusUpdate = $this->bookingService->updateStatus(
                    $paymentIntent->id,
                    'succeeded'
                );

                // get booking by payment id then generate QR Code on booking id
                $booking = $this->bookingService->getBookingByPaymentId(
                    $paymentIntent->id
                );
                $this->qrCodeService->generateQRcode($booking['id']);

                if ($ticketUpdate && $statusUpdate)
                {
                    return true;
                }
            }

            if ($event->type === 'payment_intent.payment_failed')
            {

                return $this->bookingService->updateStatus($paymentIntent->id, 'failed');
            }

            return true;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'stripe webhook failed: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return true;
        }
    }
}
