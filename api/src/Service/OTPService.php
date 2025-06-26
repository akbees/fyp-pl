<?php

namespace App\Service;

use App\Model\OTPModel;
use Psr\Log\LoggerInterface;
use App\Service\UserService;
use DateTime;

/**
 * service to connect with model and serve controller for handling request on user
 */
class OTPService
{
    public function __construct(
        private UserService $userService,
        private SmsService $SmsService,
        private OTPModel $OTPModel,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * sent user otp
     * generate otp
     * @param string $email hold user email
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function sentOTP(string $email): array
    {
        try
        {
            $otp = $this->generateOTP();
            $msg = "Your verification code is: {$otp}";
            $user = $this->userService->getUserByEmail($email);
            $isOtpStored = $this->storeOTP($user["id"], $otp);

            if ($isOtpStored === 0)
            {
                return [
                    'error' => true,
                    'message' => 'Failed to sent OTP!'
                ];
            }

            $response = $this->SmsService->sendSMS($msg, $user["data"]["mobile_no"]);

            if (!$response["error"])
            {
                return [
                    'error' => false,
                    'message' => 'Verification code sent to user!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to sent OTP!'
            ];
        }
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }

    /**
     * generate random digit for OTP
     * @return string
     * return one-time-password in plaintext format
     */
    public function generateOTP(): string
    {
        // generate 5 digit one-time-password
        return rand(10000, 99999);
    }

    /**
     * hash and store otp on db
     * @param int $userId hold the id of the user
     * @param string $otp hold the otp value
     * @return bool
     * return true on successfully stored on db
     * return false on failing to store on db
     */
    public function storeOTP(int $userId, string $otp): bool
    {
        return $this->OTPModel->add([
            "userId" => $userId,
            "otpCode" => password_hash($otp, PASSWORD_DEFAULT),
        ]);
    }

    /**
     * check for otp validity
     * @param string $email hold the user email
     * @param string $otp hold the submitted otp value
     * @return array
     */
    public function checkOTP(string $email, string $otp): array
    {
        try
        {
            $user = $this->userService->getUserByEmail($email);
            $result = $this->OTPModel->getByUserId($user["id"]);

            $isOtpMatched = password_verify($otp, $result["otp"]);

            $otpCreatedAt = new DateTime($result["createdAt"]);
            $now = new DateTime();

            // otp valid interval set to 2 min
            // PT2M = Period Time 2 Minutes
            $expirationInterval = new \DateInterval('PT2M');
            // time when the otp expire
            $expiryTime = $otpCreatedAt->add($expirationInterval);

            // check if user has past expiry time
            if ($now > $expiryTime)
            {
                // OTP is expired
                return [
                    'error' => false,
                    'data' => [
                        'message' => 'OTP is expired!',
                        'isValid' => false
                    ]
                ];
            }

            if (!$isOtpMatched)
            {
                // OTP is invalid
                return [
                    'error' => false,
                    'data' => [
                        'message' => 'OTP is invalid!',
                        'isValid' => false
                    ]
                ];
            }

            return [
                'error' => false,
                'data' => [
                    'message' => 'OTP is valid!',
                    'isValid' => true
                ]
            ];
        }
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'data' => [
                    'message' => 'Internal server error!'
                ]
            ];
        }
    }
}
