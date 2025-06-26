<?php

namespace App\Security;

use Symfony\Component\PasswordHasher\Exception\InvalidPasswordException;
use Symfony\Component\PasswordHasher\Hasher\CheckPasswordLengthTrait;
use Symfony\Component\PasswordHasher\PasswordHasherInterface;

class PasswordHasher implements PasswordHasherInterface
{
    // inherit trait CheckPasswordLengthTrait
    use CheckPasswordLengthTrait;

    // Algorithm to be used for hashing
    private $algorithm = PASSWORD_BCRYPT;
    private $options = ['cost' => 15];

    /**
     * function to hash plaintext password
     * @param string $plainPassword the password in plaintext
     * @return string the hashed password
     */
    public function hash(string $plainPassword): string
    {
        if ($this->isPasswordTooLong($plainPassword))
        {
            throw new InvalidPasswordException();
        }

        // ... hash the plain password in a secure way
        $hashedPassword = password_hash($plainPassword, $this->algorithm, $this->options);

        return $hashedPassword;
    }

    /**
     * function to verify the password
     * if plaintext password match the hashed value
     * @param string $hashedPassword the hashed value
     * @param string $plainPassword the password in plaintext
     * @return bool 
     * return true if the plaintext match the hashed value
     * return false if the plaintext does not match the hashed value
     */
    public function verify(string $hashedPassword, string $plainPassword): bool
    {
        if ('' === $plainPassword || $this->isPasswordTooLong($plainPassword))
        {
            return false;
        }

        // ... validate if the password equals the user's password in a secure way
        // verify that a given string matches the hash
        $passwordIsValid = password_verify($plainPassword, $hashedPassword);

        return $passwordIsValid;
    }

    /**
     * verify if the password needs to be re-hashed
     * if the hashed value matches the required algorithm and options
     * @param string $hashedPassword the hashed value to be verify
     * @return bool 
     * return true if the hash should be rehashed to match the given algorithm and options
     * return false if the hash matches the given algorithm and options
     */
    public function needsRehash(string $hashedPassword): bool
    {
        $needsRehash = password_needs_rehash($hashedPassword, $this->algorithm, $this->options);

        return ($needsRehash) ? true : false;
    }
}
