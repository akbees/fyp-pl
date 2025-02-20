<?php

namespace App\Model;

use Doctrine\DBAL\Connection;

class LogModel
{
    public function __construct(private Connection $connection) {}

    /**
     * add new role record
     */
    public function log(array $logData): int
    {
        $sql = 'INSERT INTO syslog (level, level_name, channel, message, occur_at)
                VALUES (:level, :levelName, :channel, :message, :occurAt)';
        $stmt = $this->connection->prepare($sql);
        $stmt->bindValue('level', $logData['level']);
        $stmt->bindValue('levelName', $logData['levelName']);
        $stmt->bindValue('channel', $logData['channel']);
        $stmt->bindValue('message', $logData['message']);
        $stmt->bindValue('occurAt', $logData['occurAt']);
        $affectedRowsCount = $stmt->executeStatement();

        return $affectedRowsCount;
    }
}
