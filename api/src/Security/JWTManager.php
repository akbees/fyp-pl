<?php

namespace App\Security;

use Symfony\Component\Security\Core\User\UserInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;

// https://github.com/lexik/LexikJWTAuthenticationBundle/blob/3.x/Resources/doc/7-manual-token-creation.rst
class JWTManager
{
    public function __construct(
        private JWTTokenManagerInterface $JWTManager
    )
    {
    }

    /**
     * generate new token for user object of type UserInterface
     * @param UserInterface $user the user object to gen token
     * @return string the JWT Token
     */
    public function genUserToken(
        UserInterface $user,
    ): string
    {
        return $this->JWTManager->create($user);
    }
}
