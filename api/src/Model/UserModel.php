<?php

namespace App\Model;

use Exception;
use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;

class UserModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    )
    {
    }

    /**
     * fetch list of users
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getAll(): array
    {
        try
        {
            $sql = "SELECT u.id, CONCAT(u.firstname, ' ', u.lastname) AS 'name', 
                    u.mobile_no AS mobileNo, u.email, u.is_active AS isActive,  
                    u.role_id AS roleId, r.user_role AS role, 
                    u.created_at AS createdAt, u.modified_at AS modifiedAt
                    FROM tbl_user AS u
                    INNER JOIN tbl_role AS r
                    ON u.role_id = r.id";
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery()->fetchAllAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch users: ' . $error->getMessage(),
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
     * fetch user by user id
     * @param int $id the id of the user to be fetch
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getById(int $id): array
    {
        try
        {
            $sql = "SELECT u.id, CONCAT(u.firstname, ' ', u.lastname) AS 'name', 
                    u.mobile_no AS mobileNo, u.email, u.is_active AS isActive,  
                    u.role_id AS roleId, r.user_role AS role, 
                    u.created_at AS createdAt, u.modified_at AS modifiedAt
                    FROM tbl_user AS u
                    INNER JOIN tbl_role AS r
                    ON u.role_id = r.id
                    WHERE u.id = :id";
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("id", $id);
            $result = $stmt->executeQuery()->fetchAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch user by id: ' . $error->getMessage(),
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
     * fetch user by user email
     * @param string $email the email of the user to be fetch
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getByEmail(string $email): array
    {
        try
        {
            $sql = 'SELECT u.id, u.firstname, u.lastname, u.mobile_no as mobileNo, 
                            u.email, u.password, u.role_id as roleId, 
                            u.is_active as isActive, 
                            r.user_role as userRole, r.role_desc as roleDesc
                    FROM tbl_user AS u
                        INNER JOIN tbl_role AS r 
                            ON u.role_id = r.id
                    WHERE u.email = :email AND is_active = :isActive';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("email", $email);
            $stmt->bindValue("isActive", 1); // fetch active only
            $result = $stmt->executeQuery()->fetchAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch user by email: ' . $error->getMessage(),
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
     * get inactive user by email
     * @param string $email the email of the user to be fetch
     * @return array
     * on success return array
     * on failure return empty array
     */
    public function getInActiveUser(string $email): array
    {
        try
        {
            $sql = 'SELECT u.id, u.firstname, u.lastname, u.mobile_no as mobileNo, 
                            u.email, u.password, u.role_id as roleId, 
                            u.is_active as isActive, 
                            r.user_role as userRole, r.role_desc as roleDesc
                    FROM tbl_user AS u
                        INNER JOIN tbl_role AS r 
                            ON u.role_id = r.id
                    WHERE u.email = :email AND is_active = :isActive';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("email", $email);
            $stmt->bindValue("isActive", 0); // fetch inactive
            $result = $stmt->executeQuery()->fetchAssociative();

            return (is_array($result)) ? $result : [];
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to fetch user by email: ' . $error->getMessage(),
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
     * add new user record
     * @param array $newUser hold the data of the new role
     * @return bool true on success and false on failure
     */
    public function add(array $newUser): bool
    {
        try
        {
            $sql = 'INSERT INTO tbl_user
                    (firstname, lastname, mobile_no, email, password, role_id, is_active)
                    VALUES 
                    (:firstname, :lastname, :mobileNo, :email, :password, :roleId, :isActive)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('firstname', $newUser['firstname']);
            $stmt->bindValue('lastname', $newUser['lastname']);
            $stmt->bindValue('mobileNo', $newUser['mobileNo']);
            $stmt->bindValue('email', $newUser['email']);
            $stmt->bindValue('password', $newUser['hashPassword']);
            $stmt->bindValue('roleId', $newUser['roleId']);
            $stmt->bindValue('isActive', 1); // set user to active by default
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to store user: ' . $error->getMessage(),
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
     * update user data
     * @param int $id hold the id of the user
     * @param array $newData hold the new data of the user
     * @return bool true on success and false on failure
     */
    public function update(array $newData): bool
    {
        try
        {
            $sql = 'UPDATE tbl_user SET 
                        firstname = :firstname, lastname = :lastname, 
                        mobile_no = :mobileNo, email = :email
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $newData['id']);
            $stmt->bindValue('firstname', $newData['firstname']);
            $stmt->bindValue('lastname', $newData['lastname']);
            $stmt->bindValue('mobileNo', $newData['mobileNo']);
            $stmt->bindValue('email', $newData['email']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update user: ' . $error->getMessage(),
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
     * set user as inactive
     * @param int $id hold the id of the user
     * @return bool true on success and false on failure
     */
    public function setInActive(int $id): bool
    {
        try
        {
            $sql = 'UPDATE tbl_user SET 
                        is_active = :isActive
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->bindValue('isActive', 0); // set to inactive
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to set user inactive: ' . $error->getMessage(),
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
     * switch user active status
     * @param int $id hold the id of the user
     * @param string $status hold the new active status
     * @return bool true on success and false on failure
     */
    public function switchUserStatus(int $id, string $status): bool
    {
        try
        {
            $sql = 'UPDATE tbl_user SET 
                        is_active = :isActive
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->bindValue('isActive', $status);
            $stmt->executeStatement();

            return true;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to update user active status: ' . $error->getMessage(),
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
     * remove user record by id
     * @param int $id hold the id of the user
     * @return bool true on success and false on failure
     */
    public function remove(int $id): bool
    {
        try
        {
            $sql = 'DELETE FROM tbl_user WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->executeStatement();

            return true;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to drop user: ' . $error->getMessage(),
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
     * update user password
     * @param string $email hold the email of the user
     * @param string $password hold the new password
     * @return bool true on success and false on failure
     */
    public function resetPassword(string $email, string $password): bool
    {
        try
        {
            $sql = 'UPDATE tbl_user SET 
                        password = :password
                    WHERE email = :email';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('email', $email);
            $stmt->bindValue('password', $password);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        }
        catch (Exception $error)
        {
            $this->logger->log(
                500,
                'failed to reset user password: ' . $error->getMessage(),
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
