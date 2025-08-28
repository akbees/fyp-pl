<?php

namespace App\Service;

use App\Model\AdminModel;
use App\Model\LogModel;
use Psr\Log\LoggerInterface;
use Exception;

class AdminService
{
    public function __construct(
        private AdminModel $adminModel,
        private LogModel $logModel,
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

    /**
     * get system log list
     * @return array
     * return array key error return bool
     * return array key message define status
     * return array key data system log list
     */
    function getSystemLogList(): array
    {
        try
        {
            $result = $this->logModel->getSystemLogList();

            return [
                'error' => false,
                'data' => $result
            ];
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

            return [
                'error' => true,
                'message' => "internal server error occured"
            ];
        }
    }

    /**
     * get system log list
     * @return array
     * return array key error return bool
     * return array key message define status
     * return array key data system log list
     */
    function getSystemLogById(int $id): array
    {
        try
        {
            $result = $this->logModel->getSystemLogById($id);

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'system log not found'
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

            return [
                'error' => true,
                'message' => "internal server error occured"
            ];
        }
    }

    /**
     * clear system log list
     * @return array
     * return array key error return bool
     * return array key message define status
     */
    function clearLog(): array
    {
        try
        {
            $result = $this->logModel->clearLog();

            if ($result)
            {
                return [
                    'error' => false,
                    'message' => 'system log cleared'
                ];
            }

            return [
                'error' => true,
                'message' => "internal system error"
            ];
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

            return [
                'error' => true,
                'message' => "internal server error occured"
            ];
        }
    }
}
