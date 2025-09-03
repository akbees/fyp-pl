<?php

namespace App\Model;

use Exception;
use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;

class AdminModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * get dashboard stats
     */
    public function getDashboardStat(): array
    {
        try
        {
            $sql = 'SELECT 
                (SELECT COUNT(*) FROM tbl_user) AS userCount,
                (SELECT COUNT(*) FROM tbl_event_type) AS eventTypeCount,
                (SELECT COUNT(*) FROM tbl_event) AS eventCount,
                (SELECT COUNT(*) FROM tbl_booking) AS bookingCount,
                (SELECT COUNT(*) FROM tbl_ticket_type) AS ticketCount,
                (SELECT COUNT(*) FROM tbl_system_log) AS systemLogCount';
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAssociative();

            return $result;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch dashboard stats: ' . $error->getMessage(),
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
}
