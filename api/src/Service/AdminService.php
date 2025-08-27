<?php

namespace App\Service;

use App\Model\AdminModel;
use Psr\Log\LoggerInterface;
use Exception;

class AdminService
{
    public function __construct(
        private AdminModel $adminModel,
        private LoggerInterface $logger,
    )
    {
    }

    /**
     * get dashboard stats
     * @return array
     * return array key error return bool
     * return array key message define status
     * return array key data dashboard stats
     */
    function getDashboardStat(): array
    {
        try
        {
            $result = $this->adminModel->getDashboardStat();

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'dashboard stats not found'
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
                'failed to fetch dashboard data: ' . $error->getMessage(),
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
                'message' => "internal server error occured"
            ];
        }
    }
}
