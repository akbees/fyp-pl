<?php

namespace App\Model;

use Doctrine\DBAL\Connection;

class RoleModel
{
    public function __construct(private Connection $connection) {}

    /**
     * fetch list of roles
     */
    public function getAll(): array
    {
        $sql = "SELECT * FROM role";
        $stmt = $this->connection->prepare($sql);
        $result = $stmt->executeQuery();

        return $result->fetchAllAssociative();
    }

    /**
     * fetch role by role id
     */
    public function getById(int $id): array
    {
        $sql = 'SELECT * FROM role WHERE id = :id';
        $stmt = $this->connection->prepare($sql);
        $stmt->bindValue("id", $id);
        $result = $stmt->executeQuery();

        return $result->fetchAssociative();
    }

    /**
     * add new role record
     */
    public function add(array $newRole): int
    {
        $sql = 'INSERT INTO role (role, role_desc)
                VALUES (:role, :roleDesc)';
        $stmt = $this->connection->prepare($sql);
        $stmt->bindValue('role', $newRole['role']);
        $stmt->bindValue('roleDesc', $newRole['roleDesc']);
        $affectedRowsCount = $stmt->executeStatement();

        return $affectedRowsCount;
    }

    /**
     * update role data
     */
    public function update(int $id, array $newData): int
    {
        $sql = 'UPDATE role SET 
                    role = :role, 
                    role_desc = :roleDesc
                WHERE id = :id';
        $stmt = $this->connection->prepare($sql);
        $stmt->bindValue('id', $id);
        $stmt->bindValue('role', $newData['role']);
        $stmt->bindValue('roleDesc', $newData['roleDesc']);
        $affectedRowsCount = $stmt->executeStatement();

        return $affectedRowsCount;
    }

    /**
     * remove role record by id
     */
    public function remove(int $id): int
    {
        $sql = 'DELETE FROM role WHERE id = :id';
        $stmt = $this->connection->prepare($sql);
        $stmt->bindValue('id', $id);
        $affectedRowsCount = $stmt->executeStatement();

        return $affectedRowsCount;
    }
}
