<?php

declare(strict_types=1);

namespace App\Controller\Api;

use App\Entity\Note;
use App\Entity\User;
use App\Repository\NoteRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route('/api/notes', name: 'api_notes_')]
class NoteController extends AbstractController
{
    public function __construct(
        private NoteRepository $noteRepository,
        private EntityManagerInterface $entityManager,
        private ValidatorInterface $validator
    ) {
    }

    #[Route('', name: 'list', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $user = $this->getCurrentUser($request);
        if (!$user) {
            return $this->unauthorizedResponse();
        }

        $search = $request->query->get('search');
        $status = $request->query->get('status');
        $category = $request->query->get('category');

        $notes = $this->noteRepository->findByUserWithFilters($user, $search, $status, $category);
        
        return new JsonResponse([
            'success' => true,
            'notes' => array_map(fn(Note $note) => $note->toArray(), $notes),
            'total' => count($notes)
        ]);
    }

    #[Route('/categories', name: 'categories', methods: ['GET'])]
    public function categories(Request $request): JsonResponse
    {
        $user = $this->getCurrentUser($request);
        if (!$user) {
            return $this->unauthorizedResponse();
        }

        $categories = $this->noteRepository->findCategoriesByUser($user);
        
        return new JsonResponse([
            'success' => true,
            'categories' => $categories
        ]);
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $user = $this->getCurrentUser($request);
        if (!$user) {
            return $this->unauthorizedResponse();
        }

        $data = json_decode($request->getContent(), true);

        // Validation
        $requiredFields = ['title', 'content', 'category'];
        foreach ($requiredFields as $field) {
            if (empty($data[$field])) {
                return new JsonResponse([
                    'success' => false,
                    'message' => "Field {$field} is required"
                ], Response::HTTP_BAD_REQUEST);
            }
        }

        $note = new Note();
        $note->setTitle($data['title'])
            ->setContent($data['content'])
            ->setCategory($data['category'])
            ->setUser($user);

        if (!empty($data['status']) && in_array($data['status'], [Note::STATUS_NEW, Note::STATUS_TODO, Note::STATUS_DONE])) {
            $note->setStatus($data['status']);
        }

        $errors = $this->validator->validate($note);
        if (count($errors) > 0) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => array_map(fn($error) => $error->getMessage(), iterator_to_array($errors))
            ], Response::HTTP_BAD_REQUEST);
        }

        $this->noteRepository->save($note);

        return new JsonResponse([
            'success' => true,
            'message' => 'Note created successfully',
            'note' => $note->toArray()
        ], Response::HTTP_CREATED);
    }

    #[Route('/{id}', name: 'show', methods: ['GET'])]
    public function show(int $id, Request $request): JsonResponse
    {
        $user = $this->getCurrentUser($request);
        if (!$user) {
            return $this->unauthorizedResponse();
        }

        $note = $this->noteRepository->findOneBy(['id' => $id, 'user' => $user]);
        
        if (!$note) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Note not found'
            ], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse([
            'success' => true,
            'note' => $note->toArray()
        ]);
    }

    #[Route('/{id}', name: 'update', methods: ['PUT'])]
    public function update(int $id, Request $request): JsonResponse
    {
        $user = $this->getCurrentUser($request);
        if (!$user) {
            return $this->unauthorizedResponse();
        }

        $note = $this->noteRepository->findOneBy(['id' => $id, 'user' => $user]);
        
        if (!$note) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Note not found'
            ], Response::HTTP_NOT_FOUND);
        }

        $data = json_decode($request->getContent(), true);

        if (isset($data['title'])) {
            $note->setTitle($data['title']);
        }
        if (isset($data['content'])) {
            $note->setContent($data['content']);
        }
        if (isset($data['category'])) {
            $note->setCategory($data['category']);
        }
        if (isset($data['status']) && in_array($data['status'], [Note::STATUS_NEW, Note::STATUS_TODO, Note::STATUS_DONE])) {
            $note->setStatus($data['status']);
        }

        $errors = $this->validator->validate($note);
        if (count($errors) > 0) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => array_map(fn($error) => $error->getMessage(), iterator_to_array($errors))
            ], Response::HTTP_BAD_REQUEST);
        }

        $this->noteRepository->save($note);

        return new JsonResponse([
            'success' => true,
            'message' => 'Note updated successfully',
            'note' => $note->toArray()
        ]);
    }

    #[Route('/{id}', name: 'delete', methods: ['DELETE'])]
    public function delete(int $id, Request $request): JsonResponse
    {
        $user = $this->getCurrentUser($request);
        if (!$user) {
            return $this->unauthorizedResponse();
        }

        $note = $this->noteRepository->findOneBy(['id' => $id, 'user' => $user]);
        
        if (!$note) {
            return new JsonResponse([
                'success' => false,
                'message' => 'Note not found'
            ], Response::HTTP_NOT_FOUND);
        }

        $this->noteRepository->remove($note);

        return new JsonResponse([
            'success' => true,
            'message' => 'Note deleted successfully'
        ]);
    }

    private function getCurrentUser(Request $request): ?User
    {
        $userId = $request->getSession()->get('user_id');
        
        if (!$userId) {
            return null;
        }

        return $this->entityManager->getRepository(User::class)->find($userId);
    }

    private function unauthorizedResponse(): JsonResponse
    {
        return new JsonResponse([
            'success' => false,
            'message' => 'Authentication required'
        ], Response::HTTP_UNAUTHORIZED);
    }
}
