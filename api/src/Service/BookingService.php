<?php

namespace App\Service;

use App\Model\BookingModel;
use App\Service\UserService;
use App\Service\EventService;
use App\Service\QrCodeService;
use App\Service\MailerService;
use Symfony\Component\HttpKernel\KernelInterface;
use Psr\Log\LoggerInterface;
use \Exception;

class BookingService
{
    public function __construct(
        private UserService $userService,
        private EventService $eventService,
        private QrCodeService $qrCodeService,
        private BookingModel $bookingModel,
        private KernelInterface $kernel,
        private MailerService $mailer,
        private LoggerInterface $logger,
    )
    {
    }

    /**
     * register new payment intent
     * @param array $bookingData hold event booking data
     * @return bool true on success and false on failure
     */
    function createBooking(array $bookingData): bool
    {
        try
        {
            return $this->bookingModel->addBooking($bookingData);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to register new payment intent: ' . $error->getMessage(),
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

    /**
     * confirm booking
     * update the ticket quantity
     * update booking status
     * generate QR Code
     * send  booking confirmation mail
     * @param string $paymentId the booking stripe payment id
     * @return void
     */
    function confirmBooking($paymentIntent): void
    {
        try
        {
            $metaData = $paymentIntent->metadata;
            $ticketId = $metaData->ticket;

            // get booking data by payment id
            $booking = $this->bookingModel->getBookingByPaymentId($paymentIntent->id);

            // update booking status to succeeded
            $this->bookingModel->updateStatus($booking['bookingId'], 'succeeded');

            // update event's ticket capacity decrement by quantity booked
            $this->eventService->updateTicketQuantity(
                $ticketId,
                $booking['quantity']
            );

            // generate and store QR Code
            $qrCode = $this->qrCodeService->generateQRcode($booking['bookingId']);
            $qrCodeSaved = $this->bookingModel->addQRcode($booking['bookingId'], $qrCode);

            if ($qrCodeSaved)
            {
                // send confirmation email
                $booking['qrCode'] = $qrCode;
                $this->sendConfirmationMail($booking);
            }
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to confirm booking: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );
        }
    }

    /**
     * abort booking
     * @param Object  $paymentId the booking stripe payment id
     * @return array
     */
    function abortBooking(Object $paymentIntent): void
    {
        try
        {
            $this->bookingModel->updateStatus($paymentIntent->id, 'failed');
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to abort booking: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );
        }
    }

    /**
     * send booking confirmation mail
     * @param array $booking confirmed booking data
     * @return void
     */
    private function sendConfirmationMail(array $booking): void
    {
        try
        {
            // $user = $this->userService->;
            $filepath = $this->kernel->getProjectDir() . '/public/images/tmpQrCode.png';

            if (file_exists($filepath))
            {
                unlink($filepath);
            }

            $qrCode = $booking['qrCode'];
            $base64Raw = substr($qrCode, strpos($qrCode, ',') + 1);
            $imageData = base64_decode($base64Raw);
            file_put_contents($filepath, $imageData);

            $receiver = $booking['userEmail'];
            $subject = 'Booking Confirmation';
            $template = '/email/booking-confirmation.html.twig';
            $this->mailer->sendMail($receiver, $subject, $template, $booking);

            unlink($filepath);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to send booking confirmation email: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );
        }
    }

    /**
     * fetch all booking
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of event
     */
    public function getBookingList(): array
    {
        try
        {
            $user = $this->userService->getJWTTokenUser();
            $result = $this->bookingModel->getBookingList($user['id']);

            if (!empty($result))
            {
                return [
                    'error' => false,
                    'data' => $result,
                ];
            }

            return [
                'error' => true,
                'message' => "no booking found",
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch list of booking by user id: ' . $error->getMessage(),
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
                'message' => "an internal error occurred",
            ];
        }
    }

    /**
     * fetch booking by id
     * @param int $bookingId the booking id to be fetch
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return booking data
     */
    public function getBookingById(int $bookingId): array
    {
        try
        {
            $myBooking = $this->bookingModel->getBookingById($bookingId);

            if (!empty($myBooking))
            {
                $location = json_decode($myBooking['location']);
                $myBooking['location'] = $location;
                return [
                    'error' => false,
                    'data' => $myBooking,
                ];
            }

            return [
                'error' => true,
                'message' => "failed to fetch booking",
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch booking by id: ' . $error->getMessage(),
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
                'message' => "an internal error occurred",
            ];
        }
    }

    /**
     * fetch booked ticket by booking id
     * @param int $bookingId the booking id to be fetch
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return ticket data
     */
    public function getTicketByBookingId(int $bookingId): array
    {
        try
        {
            $myBooking = $this->bookingModel->getTicketByBookingId($bookingId);

            if (!empty($myBooking))
            {
                return [
                    'error' => false,
                    'data' => $myBooking,
                ];
            }

            return [
                'error' => true,
                'message' => "ticket data not found",
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch ticket data by booking id: ' . $error->getMessage(),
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
                'message' => "an internal error occurred",
            ];
        }
    }
}
