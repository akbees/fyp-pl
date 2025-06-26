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
     * @param array with user if, otp code
     */
    public function add(array $otpData): bool
    {
        try
        {
            // get current datetime of timezone GMT+4
            $now = new \DateTime('now', new \DateTimeZone('GMT+4'));
            $timeStamp = $now->format('Y-m-d H:i:s');

            $sql = 'INSERT INTO tbl_otp (user_id, otp, )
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
            $this->logger->log(500, $error);

            return false;
        }
    }

    /**
     * fetch otp by user id
     * @param int $id the id of the user's otp
     * @return array|int
     * on success return array
     * on failure return (int)0
     */
    public function getByUserId(int $userId): array
    {
        try
        {
            $sql = 'SELECT * FROM tbl_otp WHERE user_id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $userId);
            $result = $stmt->executeQuery();

            return $result->fetchAssociative();
        }
        catch (Exception $error)
        {
            $this->logger->log(500, $error);

            return [];
        }
    }
}
