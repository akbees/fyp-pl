<?php

namespace App\Model;

use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;

class RoleModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    ) {}

    /**
     * fetch list of roles
     * @return array|int
     * on sucess return array
     * on failure return (int)0
     */
    public function getAll(): array | int
    {
        try {
            $sql = "SELECT * FROM role";
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery();

            return $result->fetchAllAssociative();
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

            return 0;
        }
    }

    /**
     * fetch role by role id
     * @param int $id the id of the role to be fetch
     * @return array|int
     * on success return array
     * on failure return (int)0
     */
    public function getById(int $id): array | int
    {
        try {
            $sql = 'SELECT * FROM role WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("id", $id);
            $result = $stmt->executeQuery();

            return $result->fetchAssociative();
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

            return 0;
        }
    }

    /**
     * add new role record
     * @param array $newRole hold the data of the new role
     * @return bool true on success and false on failure
     */
    public function add(array $newRole): bool
    {
        try {
            $sql = 'INSERT INTO role (role, role_desc)
                VALUES (:role, :roleDesc)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('role', $newRole['role']);
            $stmt->bindValue('roleDesc', $newRole['roleDesc']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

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
        try {
            $sql = 'UPDATE role SET 
                    role = :role, 
                    role_desc = :roleDesc
                WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->bindValue('role', $newData['role']);
            $stmt->bindValue('roleDesc', $newData['roleDesc']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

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
        try {
            $sql = 'DELETE FROM role WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

            return false;
        }
    }
}
