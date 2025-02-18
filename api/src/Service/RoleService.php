<?php

namespace App\Service;

use App\Model\RoleModel;

class RoleService
{
    public function __construct(private RoleModel $roleModel)
    {
    }

    public function getAllRole(): array
    {
        return $this->roleModel->getAll();;
    }
}
