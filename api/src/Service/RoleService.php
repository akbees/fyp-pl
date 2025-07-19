<?php

namespace App\Service;

use App\Model\RoleModel;
use Psr\Log\LoggerInterface;
use \Exception;

/**
 * service to connect with model and serve controller for handling request on role
 */
class RoleService
{
    public function __construct(
        private RoleModel $roleModel,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * get list of role
     * @return array 
     * return array key error return true on error
     * return array key message define error
     * return array key data return list of roles
     */
    public function getAllRole(): array
    {
        try
        {
            $result = $this->roleModel->getAll();

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch list of role!',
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
                'failed to retrieve roles: ' . $error->getMessage(),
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
     * get role by id
     * @param int $id the id of the role to be fetch
     * @return array
     * return array key error return true on error
     * return array key message define error
     * return array key data return role data
     */
    public function getRoleById(int $id): array
    {
        try
        {
            $result = $this->roleModel->getById($id);

            if (empty($result))
            {
                return [
                    'error' => true,
                    'message' => 'Failed to fetch role data!',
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
                'failed to retrieve role by user id: ' . $error->getMessage(),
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
     * add new role
     * @param array $newRole hold the data of the new role
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function addNewRole(array $newRole): array
    {
        try
        {
            $isSuccess = $this->roleModel->add($newRole);

            if ($isSuccess)
            {
                return [
                    'error' => false,
                    'message' => 'New role added successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to add new role!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to add new role: ' . $error->getMessage(),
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
     * update role by id
     * @param int $id hold the id of the role
     * @param array $newData hold the new data of the role
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function updateRole(int $id, array $newData): array
    {
        try
        {
            $isSuccess = $this->roleModel->update($id, $newData);

            if ($isSuccess)
            {
                return [
                    'error' => false,
                    'message' => 'Role data updated successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to update role data!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update role: ' . $error->getMessage(),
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
     * drop role record by id
     * @param int $id hold the id of the role
     * @return array
     * return array key error return true on error
     * return array key message define error
     */
    public function removeRole(int $id): array
    {
        try
        {
            $isSuccess = $this->roleModel->remove($id);

            if ($isSuccess)
            {
                return [
                    'error' => false,
                    'message' => 'Role removed successfully!'
                ];
            }

            return [
                'error' => true,
                'message' => 'Failed to remove role!'
            ];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to drop role: ' . $error->getMessage(),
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
}
