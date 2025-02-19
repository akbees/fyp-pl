<?php

namespace App\Service;

use App\Model\RoleModel;

/**
 * service to connect with model and serve controller with role request
 */
class RoleService
{
    public function __construct(private RoleModel $roleModel) {}

    /**
     * get list of role
     */
    public function getAllRole(): array
    {
        return $this->roleModel->getAll();
    }

    /**
     * get role by id
     */
    public function getRoleById(int $id): array
    {
        return $this->roleModel->getById($id);
    }

    /**
     * add new role record
     */
    public function addNewRole(array $newUser): int
    {
        return $this->roleModel->add($newUser);
    }

    /**
     * update role by id
     */
    public function updateRole(int $id, array $newUser): int
    {
        return $this->roleModel->update($id, $newUser);
    }

    /**
     * drop role record by id
     */
    public function removeRole(int $id): int
    {
        return $this->roleModel->remove($id);
    }
}
