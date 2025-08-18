<?php

namespace App\Service;

use Endroid\QrCode\Builder\Builder;
use Endroid\QrCode\Writer\PngWriter;
use Endroid\QrCode\Encoding\Encoding;
use Endroid\QrCode\RoundBlockSizeMode;
use Endroid\QrCode\ErrorCorrectionLevel;
use Endroid\QrCode\Color\Color;
use App\Model\BookingModel;
use Psr\Log\LoggerInterface;
use \Exception;

/**
 * service to generate QR Code for booked ticket
 */
class QrCodeService
{
    public function __construct(
        private BookingModel $bookingModel,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * generate QR Code
     * @param int $bookingId the id of the booking
     * @return string QR Code in base64 format or empty string on failure
     */
    public function generateQRcode(int $bookingId): string
    {
        try
        {
            $builder = new Builder(
                writer: new PngWriter(),
                writerOptions: [],
                validateResult: false,
                data: json_encode(['ACCESS_ID' => $bookingId]),
                encoding: new Encoding('UTF-8'),
                errorCorrectionLevel: ErrorCorrectionLevel::High,
                size: 190,
                margin: 5,
                roundBlockSizeMode: RoundBlockSizeMode::Margin,
                foregroundColor: new Color(133, 48, 112),
            );

            $result = $builder->build();
            $qrBase64 = base64_encode($result->getString());
            $qrBase64Image = 'data:image/png;base64,' . $qrBase64;

            return $qrBase64Image;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to generate QR Code: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return '';
        }
    }
}
