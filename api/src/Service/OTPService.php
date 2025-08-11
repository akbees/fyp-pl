<?php

namespace App\Service;

use App\Model\OTPModel;
use Psr\Log\LoggerInterface;
use DateTime;
use \Exception;

/**
 * service to connect with model and serve controller for handling request on user
 */
class OTPService
{
    public function __construct(
        private OTPModel $OTPModel,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * generate random digit for OTP
     * hash and store otp on db
     * @param int $userId the id of the user
     * @return string
     * return one-time-password in plaintext format
     */
    public function generateOTP(int $userId): string
    {
        try
        {
            // generate 5 digit one-time-password
            $otp = rand(10000, 99999);

            // storing user otp on db
            $isOtpStored = $this->OTPModel->add([
                "userId" => $userId,
                "otpCode" => password_hash($otp, PASSWORD_DEFAULT),
            ]);

            return $isOtpStored ? $otp : "";
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to generate otp: ' . $error->getMessage(),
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

    /**
     * check for otp validity
     * @param string $userId hold the user id
     * @param string $otp hold the submitted otp value
     * @return array
     * return array key error return bool
     * return array key message define error 
     */
    public function validateOTP(string $userId, string $otp): array
    {
        try
        {
            $otpData = $this->OTPModel->getByUserId($userId);

            if (empty($otpData))
            {
                return [
                    'error' => true,
                    'message' => 'Invalid OTP!'
                ];
            }

            // check if otp matched
            $isOtpMatched = password_verify($otp, $otpData["otp"]);

            if (!$isOtpMatched)
            {
                // OTP is invalid
                return [
                    'error' => true,
                    'message' => 'Invalid OTP!'
                ];
            }

            // timestamp when otp was stored in datetime format (GMT+4)
            $otpCreatedAt = new DateTime(
                $otpData["created_at"],
                new \DateTimeZone('GMT+4')
            );

            // current timestamp in datetime format (GMT+4)
            $now = new DateTime('now', new \DateTimeZone('GMT+4'));

            // otp validity period set to 3 minutes
            // PT3M = Period Time 3 Minutes
            // https://www.php.net/manual/en/dateinterval.createfromdatestring.php
            $expirationInterval = new \DateInterval('PT3M');
            $expiryTime = $otpCreatedAt->add($expirationInterval);

            // check if user has past expiry time
            if ($now > $expiryTime)
            {
                // if otp expired drop it
                $this->dropOTP($otpData['id']);

                return [
                    'error' => true,
                    'expired' => true,
                ];
            }

            // drop if otp valid
            $this->dropOTP($otpData['id']);

            return [
                'error' => false,
                'expired' => false,
                'message' => 'OTP is valid!',
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to validate otp: ' . $error->getMessage(),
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
                'expired' => false,
                'message' => 'Internal server error!'
            ];
        }
    }

    /**
     * drop otp by id
     * @param string $id hold the otp id
     * @return bool
     * return true on success
     * return false on failure
     */
    public function dropOTP(int $id): bool
    {
        try
        {
            return $this->OTPModel->dropOTP($id);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to drop otp by otp id: ' . $error->getMessage(),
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
     * drop otp for user by email
     * @param string $email hold the email of the user
     * @return bool
     * return true on success
     * return false on failure
     */
    public function dropOTPByEmail(string $email): bool
    {
        try
        {
            return $this->OTPModel->dropOTPByEmail($email);
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to drop otp by email: ' . $error->getMessage(),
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
