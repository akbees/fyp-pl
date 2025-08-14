<?php

namespace App\Model;

use Doctrine\DBAL\Connection;
use Exception;
use PhpParser\Node\Expr\Cast\Bool_;
use Psr\Log\LoggerInterface;

class OTPModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * add new otp record
     * @param array of userId and otp code
     */
    public function add(array $otpData): bool
    {
        try
        {
            // get current datetime of timezone GMT+4
            $now = new \DateTime('now', new \DateTimeZone('GMT+4'));
            $timeStamp = $now->format('Y-m-d H:i:s');

            $sql = 'INSERT INTO tbl_otp (user_id, otp, created_at)
                VALUES (:userId, :otpCode, :createdAt)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('userId', $otpData['userId']);
            $stmt->bindValue('otpCode', $otpData['otpCode']);
            $stmt->bindValue('createdAt', $timeStamp);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to store otp: ' . $error->getMessage(),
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
     * fetch otp by user id
     * @param string $id the id of the user
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getByUserId(string $userId): array
    {
        try
        {
            $sql = 'SELECT * FROM tbl_otp 
                    WHERE user_id = :id 
                    ORDER BY created_at 
                    DESC LIMIT 1';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $userId);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch otp by user id: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return [];
        }
    }

    /**
     * fetch otp by user email
     * @param string $email user's email
     * @return array
     */
    public function getByEmail(string $email): array
    {
        try
        {
            $sql = 'SELECT t1.id, t1.email, t1.mobile_no, t2.*
                    FROM tbl_user t1
                    INNER JOIN tbl_otp t2 ON t1.id = t2.user_id
                    WHERE t1.email = :email';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('email', $email);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch otp by user email: ' . $error->getMessage(),
                [
                    'context' => [
                        'code' => $error->getCode(),
                        'file' => $error->getFile(),
                        'line' => $error->getLine(),
                        'trace' => $error->getTrace()
                    ],
                ]
            );

            return [];
        }
    }

    /**
     * drop otp by id
     * @param string $id the otp id
     * @return bool
     * on success return true
     * on failure return false
     */
    public function dropOTP(int $id): bool
    {
        try
        {
            $sql = 'DELETE FROM tbl_otp
                    WHERE id = :otpId';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('otpId', $id);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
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
     * drop drop otp by user email
     * @param string $email the email of the user
     * @return bool
     * on success return true
     * on failure return false
     */
    public function dropOTPByEmail(string $email): bool
    {
        try
        {
            // https://dev.mysql.com/doc/refman/8.4/en/delete.html
            $sql = 'DELETE t1
                    FROM tbl_otp t1
                    INNER JOIN tbl_user t2 ON t2.id = t1.user_id
                    WHERE t2.email = :email';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('email', $email);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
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
