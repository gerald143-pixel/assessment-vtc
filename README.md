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
- **Docker**: >= 24 (recommended)
- **Docker Compose**: >= 1.29
- **Node.js**: >= 18  
- **PHP**: >= 7.4 (if running without Docker)
- **Yarn**: package manager
- **Composer**: PHP dependency manager

## Getting Started

### Docker Setup (Recommended)
The application is fully configured to run with Docker:

```bash
# Install dependencies
composer install
yarn install

# Setup environment (if not already done)
cp .env.dist .env

# Build and start with Docker
docker-compose up -d

# Build frontend assets
yarn build
```

**Application is now running at: http://localhost:81**

### Manual Setup (Alternative)
If you prefer to run without Docker:

```bash
# Install dependencies
composer install
yarn install

# Setup environment
cp .env.dist .env

# Create the database and run migrations
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate --no-interaction

# Build the frontend
yarn build

# Start server
php -S localhost:8000 -t public/
```

**Access the application at: http://localhost:8000**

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
├── src/                    # The Symfony backend - where the magic happens
│   ├── Controller/Api/     # API controllers that handle requests
│   ├── Entity/             # Database models (User and Note)
│   ├── Repository/         # Database queries live here
│   └── Service/           # Business logic and email handling
├── assets/                # React frontend - what you actually see
│   ├── components/        # Reusable UI pieces
│   ├── contexts/         # App-wide state management
│   └── pages/            # Main page components
├── migrations/           # Database structure updates
├── var/emails/          # Where confirmation emails are saved
└── public/build/       # Compiled frontend files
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