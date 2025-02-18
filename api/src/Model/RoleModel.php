<?php

namespace App\Model;

use Doctrine\DBAL\Connection;

class RoleModel
{
    public function __construct(private Connection $connection)
    {
    }

    public function getAll(): array
    {
        $sql = "SELECT * FROM role";
        $stmt = $this->connection->prepare($sql);
        $result = $stmt->executeQuery();

        return $result->fetchAllAssociative();
    }
}
