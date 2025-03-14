<?php

namespace App\Model;

use Doctrine\DBAL\Connection;
use Psr\Log\LoggerInterface;

class UserModel
{
    public function __construct(
        private Connection $connection,
        private LoggerInterface $logger
    ) {}

    /**
     * fetch list of users
     * @return array|int
     * on sucess return array
     * on failure return (int)0
     */
    public function getAll(): array | int
    {
        try {
            $sql = "SELECT * FROM user";
            $stmt = $this->connection->prepare($sql);
            $result = $stmt->executeQuery();

            return $result->fetchAllAssociative();
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

            return 0;
        }
    }

    /**
     * fetch user by user id
     * @param int $id the id of the user to be fetch
     * @return array|int
     * on success return array
     * on failure return (int)0
     */
    public function getById(int $id): array | int
    {
        try {
            $sql = 'SELECT * FROM user WHERE id = :id';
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
     * fetch user by user email
     * @param string $email the email of the user to be fetch
     * @return array|int
     * on success return array
     * on failure return (int)0
     */
    public function getByEmail(string $email): array | int
    {
        try {
            $sql = 'SELECT u.id, u.name, u.surname, u.mobile_no, u.email, u.password, u.role_id, r.role_ref, r.role_desc 
                    FROM user AS u
                        INNER JOIN role AS r 
                            ON u.role_id = r.id
                    WHERE u.email = :email';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue("email", $email);
            $result = $stmt->executeQuery();

            return $result->fetchAssociative();
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

            return 0;
        }
    }

    /**
     * add new user record
     * @param array $newUser hold the data of the new role
     * @return bool true on success and false on failure
     */
    public function add(array $newUser): bool
    {
        try {
            $sql = 'INSERT INTO user
                    (name, surname, mobile_no, email, password, role_id)
                    VALUES 
                    (:name, :surname, :mobileNo, :email, :password, :roleId)';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('name', $newUser['name']);
            $stmt->bindValue('surname', $newUser['surname']);
            $stmt->bindValue('mobileNo', $newUser['mobileNo']);
            $stmt->bindValue('email', $newUser['email']);
            $stmt->bindValue('password', $newUser['hashPassword']);
            $stmt->bindValue('roleId', $newUser['roleId']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

            return false;
        }
    }

    /**
     * update user data
     * @param int $id hold the id of the user
     * @param array $newData hold the new data of the user
     * @return bool true on success and false on failure
     */
    public function update(int $id, array $newData): bool
    {
        try {
            $sql = 'UPDATE user SET 
                        name = :name, surname = :surname, mobile_no = :mobileNo, 
                        email = :email, password = :password, role_id = :roleId
                    WHERE id = :id';
            $stmt = $this->connection->prepare($sql);
            $stmt->bindValue('id', $id);
            $stmt->bindValue('name', $newData['name']);
            $stmt->bindValue('surname', $newData['surname']);
            $stmt->bindValue('mobileNo', $newData['mobileNo']);
            $stmt->bindValue('email', $newData['email']);
            $stmt->bindValue('password', $newData['password']);
            $stmt->bindValue('roleId', $newData['roleId']);
            $affectedRowsCount = $stmt->executeStatement();

            return ($affectedRowsCount > 0) ? true : false;
        } catch (\Exception $error) {
            $this->logger->log(500, $error);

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
        try {
            $sql = 'DELETE FROM user WHERE id = :id';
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
