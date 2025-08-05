<?php

namespace App\Model;

use Doctrine\DBAL\Connection;

class LogModel
{
    public function __construct(private Connection $connection)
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
}
