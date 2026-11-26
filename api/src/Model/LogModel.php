<?php

namespace App\Model;

use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;
use Exception;

class LogModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * add new role record
     */
    public function log(array $logData): int
    {
        $sql = 'INSERT INTO tbl_system_log (level_code, level_name, channel, error_msg, context, created_at)
                VALUES (:levelCode, :levelName, :channel, :errorMsg, :context, :createdAt)';
        $stmt = $this->connection->prepare($sql);
        $stmt->bindValue('levelCode', $logData['levelCode']);
        $stmt->bindValue('levelName', $logData['levelName']);
        $stmt->bindValue('channel', $logData['channel']);
        $stmt->bindValue('errorMsg', $logData['message']);
        $stmt->bindValue('context', $logData['context']);
        $stmt->bindValue('createdAt', $logData['createdAt']);
        $affectedRowsCount = $stmt->executeStatement();

        return ($affectedRowsCount > 0) ? true : false;
    }

    /**
     * get system logs
     * @return array
     */
    public function getSystemLogList(): array
    {
        try
        {
            $sql = 'SELECT id, level_code AS levelCode, level_name AS levelName, channel,
                    error_msg AS message, created_at AS occurredAt
                    FROM tbl_system_log 
                    ORDER BY created_at DESC';
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return $result;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch system log list: ' . $error->getMessage(),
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
     * get system log by id
     * @param int $id the record id
     * @return array
     */
    public function getSystemLogById(int $id): array
    {
        try
        {
            $sql = 'SELECT id, level_code AS levelCode, level_name AS levelName, channel,
                    error_msg AS message, created_at AS occurredAt, context
                    FROM tbl_system_log 
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("id", $id);
            $result = $stmt->executeQuery()->fetchAssociative();

            return $result;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch system log by id: ' . $error->getMessage(),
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
     * clear all records from tbl_system_log
     * @param int $id the record id
     * @return array
     */
    public function clearLog(): bool
    {
        try
        {
            $sql = 'TRUNCATE TABLE tbl_system_log';
            $stmt = $this->connection->prepare($sql);
            $stmt->executeStatement();

            return true;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to clear system log: ' . $error->getMessage(),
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
     * add record to tbl_system_log
     * @param array data
     * @return bool
     */
    public function addLog(array $data): bool
    {
        try
        {
            $sql = 'SELECT id, levelcode AS levelCode, levelname AS levelName, channel,
                    error_msg AS message, created_at AS occurredAt
                    FROM tbl_system_log 
                    ORDER BY created_at DESC';
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return true;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to perform task: ' . $error->getMessage(),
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
