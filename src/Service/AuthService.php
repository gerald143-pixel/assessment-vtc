<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\User;
use App\Repository\UserRepository;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AuthService
{
    public function __construct(
        private UserRepository $userRepository,
        private UserPasswordHasherInterface $passwordHasher,
        private EmailService $emailService,
        private string $projectDir
    ) {
    }

    public function registerUser(array $userData): User
    {
        $user = new User();
        $user->setEmail($userData['email'])
            ->setFirstName($userData['firstName'])
            ->setLastName($userData['lastName'])
            ->setConfirmationToken($this->generateToken());

        $hashedPassword = $this->passwordHasher->hashPassword($user, $userData['password']);
        $user->setPassword($hashedPassword);

        $this->userRepository->save($user);

        // Send confirmation email
        $this->emailService->sendConfirmationEmail($user);

        return $user;
    }

    public function confirmUser(string $token): bool
    {
        $user = $this->userRepository->findByConfirmationToken($token);
        
        if (!$user) {
            return false;
        }

        $user->setIsVerified(true)
            ->setConfirmationToken(null);

        $this->userRepository->save($user);

        return true;
    }

    public function authenticateUser(string $email, string $password): ?User
    {
        $user = $this->userRepository->findByEmail($email);
        
        if (!$user || !$user->isVerified()) {
            return null;
        }

        if (!$this->passwordHasher->isPasswordValid($user, $password)) {
            return null;
        }

        return $user;
    }

    private function generateToken(): string
    {
        return bin2hex(random_bytes(32));
    }
}
