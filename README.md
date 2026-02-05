# VTC Challenge - Notes Management System

A full-stack web application built with Symfony 5.4 backend and React 18 with TypeScript frontend for managing personal notes with authentication and filtering capabilities.

## Features

### User Management
- User registration with form validation
- Email confirmation system (emails saved as HTML files in var/emails/)
- Secure login and logout with session management
- Password protection with hashing

### Notes System
- Create notes with title, content, category, and status
- View notes in responsive grid layout
- Edit notes with inline editing capabilities
- Delete notes with confirmation dialogs
- Search notes by title and content in real-time
- Filter by status (New, To Do, Done)
- Filter by category (dynamic based on user's notes)

### Technical Features
- Single Page Application (SPA) with React
- RESTful API with JSON responses
- Responsive design for desktop and mobile
- TypeScript for type safety
- Real-time updates without page refreshes
- Input validation on both client and server
- Error handling with user-friendly messages

## Technology Stack

**Backend:**
- PHP 8.4
- Symfony 5.4
- Doctrine ORM
- SQLite Database
- Session-based Authentication

**Frontend:**
- React 18
- TypeScript
- Styled Components
- Context API for state management
- Webpack Encore for asset compilation

## Requirements

To run this project you need:
- PHP 8.4 or higher
- Node.js 18 or higher
- Yarn package manager
- Composer

## Getting Started

### Install Dependencies
```bash
# Install PHP dependencies
composer install

# Install Node.js dependencies
yarn install
```

### Setup Environment
```bash
# Copy environment file
cp .env.dist .env
```

### Setup Database
```bash
# Create database and run migrations
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate --no-interaction
```

### Build Assets
```bash
# Build for production
yarn build

# OR for development with auto-reload
yarn watch
```

### Start the Server
```bash
# Using PHP built-in server (recommended)
php -S localhost:8081 -t public/

# OR using Docker
docker-compose up -d
```

### Access the Application
Open your browser and go to: http://localhost:8081

## Demo Account

You can use this account for testing:
- Email: test@example.com
- Password: password123

Or register a new account to test the email confirmation process.

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/confirm/{token}` - Email confirmation
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Notes Endpoints
- `GET /api/notes` - List notes (supports search and filtering)
- `POST /api/notes` - Create new note
- `GET /api/notes/{id}` - Get specific note
- `PUT /api/notes/{id}` - Update note
- `DELETE /api/notes/{id}` - Delete note
- `GET /api/notes/categories` - Get user's categories

### Query Parameters
- `?search=text` - Search in title and content
- `?status=new|todo|done` - Filter by status
- `?category=categoryName` - Filter by category

## Project Structure

```
├── src/                    # Symfony backend
│   ├── Controller/Api/     # REST API controllers
│   ├── Entity/             # Database entities
│   ├── Repository/         # Data access layer
│   └── Service/           # Business logic
├── assets/                # React frontend
│   ├── components/        # Reusable React components
│   ├── contexts/         # State management
│   └── pages/            # Page-level components
├── migrations/           # Database migrations
├── var/emails/          # Email confirmation files
└── public/build/       # Compiled frontend assets
```

## Development

### Frontend Development
```bash
# Watch mode for development (auto-reload)
yarn watch

# Build for production
yarn build
```

### Backend Development
```bash
# Run Symfony console commands
php bin/console [command]

# Clear cache
php bin/console cache:clear

# Database operations
php bin/console doctrine:migrations:migrate
```

## UI/UX Features

- Clean design with professional styling
- Responsive layout that works on all devices
- Loading states for better user experience
- Error messages with helpful feedback
- Success notifications for completed actions
- Confirmation dialogs for destructive operations
- Real-time search with debounced input
- Status badges with color coding
- Modal forms for creating and editing

## Security Features

- Password hashing using Symfony's security system
- Email verification before account activation
- Session management with CSRF protection
- Input validation on both frontend and backend
- SQL injection prevention through Doctrine ORM
- XSS protection with proper data escaping
- User data isolation (users only see their own notes)

## Email Confirmation

The email confirmation system saves HTML files in the `var/emails/` directory with the format:
```
confirmation_{user_id}_{timestamp}.html
```

Each email contains:
- Professional HTML template
- Clickable confirmation button
- Direct confirmation URL
- Security notice and instructions


Built with Symfony and React