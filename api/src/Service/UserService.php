<?php

namespace App\Service;

use App\Model\OTPModel;
use App\Model\UserModel;
use Psr\Log\LoggerInterface;
use App\Security\PasswordHasher;

/**
 * service to connect with model and serve controller for handling request on user
 */
class UserService
{
    public function __construct(
        private UserModel $userModel,
        private OTPModel $OTPModel,
        private LoggerInterface $logger,
        private PasswordHasher $hasher,
        private SmsService $SmsService
    )
    {
    }

    /**
     * get list of user
     * @return array 
     * return array key error return true on error
     * return array key message define error
     * return array key data return list of users
     */
    public function getAllUser(): array
    {
        try
        {
            $result = $this->userModel->getAll();

            if (is_int($result) && $result === 0)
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
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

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
     * return array key error return true on error
     * return array key message define error
     * return array key data return user data
     */
    public function getUserById(int $id): array
    {
        try
        {
            $result = $this->userModel->getById($id);

            if (is_int($result) && $result === 0)
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch user data!',
                    'data' => []
                ];
            }

            return [
                'error' => false,
                'data' => $result["data"]
            ];
        }
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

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
     * return array key error return true on error
     * return array key message define error
     * return array key data return user data
     */
    public function getUserByEmail(string $email): array
    {
        try
        {
            $result = $this->userModel->getByEmail($email);

            if (is_int($result) && $result === 0)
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
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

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
     * return array key error return true on error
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
                    'message' => 'New user added successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to add new user!'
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
     * update user by id
     * @param int $id hold the id of the user
     * @param array $newData hold the new data of the user
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function updateUser(int $id, array $newData): array
    {
        try
        {
            $isSuccess = $this->userModel->update($id, $newData);

            if ($isSuccess)
            {
                return [
                    'error' => false,
                    'message' => 'User data updated successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to update user data!'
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
     * drop user record by id
     * @param int $id hold the id of the user
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function removeUser(int $id): array
    {
        try
        {
            $isSuccess = $this->userModel->remove($id);

            if ($isSuccess)
            {
                return [
                    'error' => false,
                    'message' => 'User removed successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to remove user!'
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
     * reset user password
     * @param array $userData hold the new password of the user
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function resetPassword(string $email, string $newPassword): array
    {
        try
        {
            $email = $email;
            $hashedPassword = $this->hasher->hash($newPassword);
            $isReset = $this->userModel->resetPassword($email, $hashedPassword);

            if ($isReset)
            {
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
        catch (\Exception $error)
        {
            $this->logger->log(500, $error);

            return [
                'error' => true,
                'message' => 'Internal server error!'
            ];
        }
    }
}
