<?php

namespace App\Model;

use Exception;
use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;

class RoleModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * fetch list of roles
     * @return array|int
     * on success return array
     * on failure return (int)0
     */
    public function getAll(): array
    {
        try
        {
            $sql = "SELECT * FROM tbl_role";
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch roles: ' . $error->getMessage(),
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
     * fetch role by id
     * @param int $id the id of the role to be fetch
     * @return array|int
     * on success return array
     * on failure return (int)0
     */
    public function getById(int $id): array
    {
        try
        {
            $sql = 'SELECT * FROM tbl_role WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("id", $id);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch role by id: ' . $error->getMessage(),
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
     * add new role record
     * @param array $newRole hold the data of the new role
     * @return bool true on success and false on failure
     */
    public function add(array $newRole): bool
    {
        try
        {
            $sql = 'INSERT INTO tbl_role (user_role, role_desc)
                VALUES (:userRole, :roleDesc)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('userRole', $newRole['role']);
            $stmt->bindValue('roleDesc', $newRole['roleDesc']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to store role: ' . $error->getMessage(),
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
     * update role data
     * @param int $id hold the id of the role
     * @param array $newData hold the new data of the role
     * @return bool true on success and false on failure
     */
    public function update(int $id, array $newData): bool
    {
        try
        {
            $sql = 'UPDATE tbl_role SET 
                    user_role = :userRole, 
                    role_desc = :roleDesc
                WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->bindValue('userRole', $newData['role']);
            $stmt->bindValue('roleDesc', $newData['roleDesc']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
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

            return false;
        }
    }

    /**
     * remove role record by id
     * @param int $id hold the id of the role
     * @return bool true on success and false on failure
     */
    public function remove(int $id): bool
    {
        try
        {
            $sql = 'DELETE FROM tbl_role WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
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

            return false;
        }
    }
}
