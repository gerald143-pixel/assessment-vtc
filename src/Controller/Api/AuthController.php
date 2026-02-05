<?php

declare(strict_types=1);

namespace App\Controller\Api;

use App\Service\AuthService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/auth', name: 'api_auth_')]
class AuthController extends AbstractController
{
    public function __construct(
        private AuthService $authService,
        private ValidatorInterface $validator,
        private EntityManagerInterface $entityManager
    ) {
    }

    #[Route('/register', name: 'register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        // Basic validation
        $requiredFields = ['email', 'password', 'firstName', 'lastName'];
        foreach ($requiredFields as $field) {
            if (empty($data[$field])) {
                return new JsonResponse([
                    'success' => false,
                    'message' => "Field {$field} is required"
                ], Response::HTTP_BAD_REQUEST);
            }
        }

        // Validate email format
        if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Invalid email format'
            ], Response::HTTP_BAD_REQUEST);
        }

        // Validate password strength
        if (strlen($data['password']) < 6) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Password must be at least 6 characters long'
            ], Response::HTTP_BAD_REQUEST);
        }

        try {
            $user = $this->authService->registerUser($data);
            
            return new JsonResponse([
                'success' => true,
                'message' => 'User registered successfully. Please check your email for confirmation.',
                'user' => [
                    'id' => $user->getId(),
                    'email' => $user->getEmail(),
                    'firstName' => $user->getFirstName(),
                    'lastName' => $user->getLastName(),
                    'isVerified' => $user->isVerified()
                ]
            ], Response::HTTP_CREATED);
            
        } catch (\Exception $e) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Registration failed: ' . $e->getMessage()
            ], Response::HTTP_CONFLICT);
        }
    }

    #[Route('/login', name: 'login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        if (empty($data['email']) || empty($data['password'])) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Email and password are required'
            ], Response::HTTP_BAD_REQUEST);
        }

        $user = $this->authService->authenticateUser($data['email'], $data['password']);

        if (!$user) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Invalid credentials or account not verified'
            ], Response::HTTP_UNAUTHORIZED);
        }

        // For simplicity, used session-based authentication
        $request->getSession()->set('user_id', $user->getId());

        return new JsonResponse([
            'success' => true,
            'message' => 'Login successful',
            'user' => [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'fullName' => $user->getFullName()
            ]
        ]);
    }

    #[Route('/confirm/{token}', name: 'confirm', methods: ['GET'])]
    public function confirm(string $token): JsonResponse
    {
        $success = $this->authService->confirmUser($token);

        if (!$success) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Invalid or expired confirmation token'
            ], Response::HTTP_BAD_REQUEST);
        }

        return new JsonResponse([
            'success' => true,
            'message' => 'Email confirmed successfully! You can now login.'
        ]);
    }

    #[Route('/logout', name: 'logout', methods: ['POST'])]
    public function logout(Request $request): JsonResponse
    {
        $request->getSession()->invalidate();

        return new JsonResponse([
            'success' => true,
            'message' => 'Logout successful'
        ]);
    }

    #[Route('/me', name: 'me', methods: ['GET'])]
    public function me(Request $request): JsonResponse
    {
        $userId = $request->getSession()->get('user_id');
        
        if (!$userId) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Not authenticated'
            ], Response::HTTP_UNAUTHORIZED);
        }

        $user = $this->entityManager->getRepository(\App\Entity\User::class)->find($userId);
        
        if (!$user) {
            return new JsonResponse([
                'success' => false,
                'message' => 'User not found'
            ], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse([
            'success' => true,
            'user' => [
                'id' => $user->getId(),
                'email' => $user->getEmail(),
                'firstName' => $user->getFirstName(),
                'lastName' => $user->getLastName(),
                'fullName' => $user->getFullName()
            ]
        ]);
    }
}
