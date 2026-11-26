<?php

namespace App\Service;

use Symfony\Bundle\SecurityBundle\Security;
use App\Model\UserModel;
use App\Security\JWTManager;
use App\Security\User;
use Psr\Log\LoggerInterface;
use App\Security\PasswordHasher;
use \Exception;
use DateTimeImmutable;

/**
 * service to connect with model and serve controller for handling request on user
 */
class UserService
{
    public function __construct(
        private UserModel $userModel,
        private LoggerInterface $logger,
        private PasswordHasher $hasher,
        private SmsService $SmsService,
        private MailerService $mailerService,
        private OTPService $otpService,
        private Security $security,
        private JWTManager $jwtManager,
        private User $user,
    )
    {
    }

    /**
     * get logged in user array from token
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data return user array
     */
    public function getJWTTokenUser(): array
    {
        try
        {
            $email = $this->security->getUser()->getUserIdentifier();
            $result = $this->getUserByEmail($email);
            return $result['error'] ? [] : $result['data'];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to get logged in user from token: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get current user data
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data return user array
     */
    public function getUserData(): array
    {
        try
        {
            $email = $this->security->getUser()->getUserIdentifier();
            $result = $this->getUserByEmail($email);

            if ($result['error'])
            {
                return [
                    'error' => true,
                    'message' => $result['message']
                ];
            }

            return [
                'error' => false,
                'message' => $result['message'],
                'data' => [
                    'id' => $result['data']['id'],
                    'firstname' => $result['data']['firstname'],
                    'lastname' => $result['data']['lastname'],
                    'email' => $result['data']['email'],
                    'mobileNo' => $result['data']['mobileNo'],
                ]
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to get current user data: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get list of user
     * @return array 
     * return array key error return bool
     * return array key message define error
     * return array key data return list of users
     */
    public function getAllUser(): array
    {
        try
        {
            $result = $this->userModel->getAll();

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch list of user!',
                    'data' => []
                ];
            }

            return [
                'error' => false,
                'data' => $result
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve users: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get user by id
     * @param int $id the id of the user to be fetch
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data return user data
     */
    public function getUserById(int $id): array
    {
        try
        {
            $result = $this->userModel->getById($id);

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch user data!',
                    'data' => []
                ];
            }

            return [
                'error' => false,
                'data' => $result
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve user by id: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get user by email
     * @param string $email the email of the user to be fetch
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data return user data
     */
    public function getUserByEmail(string $email): array
    {
        try
        {
            $result = $this->userModel->getByEmail($email);

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch user data!',
                    'data' => []
                ];
            }

            return [
                'error' => false,
                'message' => 'User found!',
                'data' => $result
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve user by email: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * get inactive user
     * @param string $email the email of the user to be fetch
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data return user data
     */
    public function getInActiveUser(string $email): array
    {
        try
        {
            $result = $this->userModel->getInActiveUser($email);

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch user data!',
                    'data' => []
                ];
            }

            return [
                'error' => false,
                'message' => 'User found!',
                'data' => $result
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to retrieve inactive user: ' . $error->getMessage(),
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
                'message' => 'Internal server error!',
                'data' => []
            ];
        }
    }

    /**
     * add new user
     * @param array $newUser hold the data of the new user
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function addNewUser(array $newUser): array
    {
        try
        {
            $hashedPassword = $this->hasher->hash($newUser['password']);
            $newUser['hashPassword'] = $hashedPassword;

            $isSuccess = $this->userModel->add($newUser);

            if ($isSuccess)
            {
                return [
                    'error' => false,
                    'message' => 'New user registered successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to register new user!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to register new user: ' . $error->getMessage(),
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
     * update user data
     * @param array $newData hold the new data of the user
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function updateUser(array $newData): array
    {
        try
        {
            $isSuccess = $this->userModel->update($newData);

            if (!$isSuccess)
            {
                return [
                    'error' => true,
                    'message' => 'User data not updated'
                ];
            }

            // fetch user with new data by new email (email possibly changed)
            $userData = $this->getUserByEmail($newData["email"]);

            // create user of type UserInterface
            $this->user->setFirstname($userData['data']['firstname']);
            $this->user->setLastname($userData['data']['lastname']);
            $this->user->setMobileNo($userData['data']['mobileNo']);
            $this->user->setRoleId($userData['data']['roleId']);
            $this->user->setEmail($userData['data']['email']);
            $this->user->setPassword($userData['data']['password']);
            $this->user->setRoles([$userData['data']['userRole']]);
            $this->user->setIsActive($userData['data']['isActive']);

            // generate new token
            $newToken = $this->jwtManager->genUserToken($this->user);

            // check if token has two dot(.)
            if (preg_match('/^[^.]+\.[^.]+\.[^.]+$/', $newToken))
            {
                return [
                    'error' => false,
                    "data" => [
                        'newToken' => $newToken,
                        'message' => 'user data updated successfully'
                    ]
                ];
            }

            return [
                'error' => true,
                'message' => 'an error occurred while updating user data!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update user: ' . $error->getMessage(),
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
     * process user account deletion
     * @param int $id hold the id of the user
     * @return array
     * return array key error return bool
     * return array key message define error
     * return array key data
     */
    public function setInActive(int $id): array
    {
        try
        {
            $isInActive = $this->userModel->setInActive($id);

            if (!$isInActive)
            {
                return [
                    'error' => true,
                    'message' => 'Failed to process account deletion request!'
                ];
            }

            $userOutput = $this->getUserById($id);
            $user = $userOutput['data'];
            $user['userEmail'] = $user['email'];

            $dt = new DateTimeImmutable();
            $datetime = $dt->setTimezone(
                new \DateTimeZone('GMT+4')
            )->format('Y-m-d H:i:s');
            $user['requestedAt'] = $datetime;

            $user['supportUrl'] = $_ENV['SUPPORT_URL'];

            // email template cannot have email param
            unset($user['email']);

            // inform admin of account deletion request
            $mailedToAdmin = $this->mailerService->sendMailToAdmin(
                'Delete User Account Request',
                '/email/delete-account-request.html.twig',
                $user
            );

            // confirm receipt of deletion request
            $mailedToMember = $this->mailerService->sendMail(
                $user['userEmail'],
                'Delete User Account Request',
                '/email/acknowledge-deletion-request.html.twig',
                $user
            );

            if (!$mailedToAdmin && !$mailedToMember)
            {
                // if mail not sent to admin and member/organizer
                return [
                    'error' => true,
                    'message' => 'Failed to process account deletion request!'
                ];
            }

            return [
                'error' => false,
                'data' => ['isInActive' => true]
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'Failed to process account deletion request!: ' . $error->getMessage(),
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
     * switch user active status
     * @param int $id hold the id of the user
     * @param string $status hold the new active status
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function switchUserStatus(int $id, string $status): array
    {
        try
        {
            $isSuccess = $this->userModel->switchUserStatus($id, $status);

            if (!$isSuccess)
            {
                return [
                    'error' => true,
                    'message' => 'An error occurred!'
                ];
            }

            return [
                'error' => false,
                'message' => 'User status updated successfully!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update user active status: ' . $error->getMessage(),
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
     * drop user
     * @param int $id hold the id of the user
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function removeUser(int $id): array
    {
        try
        {
            $isSuccess = $this->userModel->remove($id);

            if (!$isSuccess)
            {
                return [
                    'error' => true,
                    'message' => 'An error occurred!'
                ];
            }

            return [
                'error' => false,
                'message' => 'User removed successfully!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to remove user: ' . $error->getMessage(),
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
     * sent otp to user
     * @param string $email hold the email of the user
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function sentOTP(string $email): array
    {
        try
        {
            $user = $this->userModel->getByEmail($email);

            if (empty($user))
            {
                return [
                    'error' => true,
                    'message' => 'User account not found!'
                ];
            }

            $otp = $this->otpService->generateOTP($user['id']);

            if ($otp === '')
            {
                return [
                    'error' => true,
                    'message' => 'failed to generate OTP!'
                ];
            }

            $msg = "Your verification code is: {$otp}";
            $response = $this->SmsService->sendSMS($msg, $user["mobileNo"]);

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
        catch (Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }

    /**
     * validate otp for user
     * @param string $email hold the email of the user
     * @param string $otp hold the otp to be validated
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function checkOTP(string $email, string $otp): array
    {
        try
        {
            $user = $this->userModel->getByEmail($email);

            if (empty($user))
            {
                return [
                    'error' => true,
                    'message' => 'User account not found!'
                ];
            }

            return $this->otpService->validateOTP($user['id'], $otp);
        }
        catch (Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }

    /**
     * reset user password
     * @param string $newPassword hold the new password
     * @param string $email hold user email
     * @param string $otp hold the user otp
     * @return array
     * return array key error return bool
     * return array key message define error
     */
    public function resetPassword(string $newPassword, string $email, string $otp): array
    {
        try
        {
            $validation = $this->checkOTP($email, $otp);

            if ($validation['error'])
            {
                return $validation;
            }

            // update user password
            $hashedPassword = $this->hasher->hash($newPassword);
            $isReset = $this->userModel->resetPassword($email, $hashedPassword);

            if ($isReset)
            {
                // clear user otp from db
                $this->otpService->dropOTPByEmail($email);

                return [
                    'error' => false,
                    'message' => 'Password Reset Successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Password Reset failed!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }
}
