# Assignment Test MSI

Full-stack application with Express.js backend and React frontend.

## Project Structure

```
DEVI_FULLSTACK_TECH/
├── backend/          # Express.js API server
├── frontend/         # React + TypeScript + Vite application
└── database.sql      # PostgreSQL database schema
```

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up PostgreSQL database:
   - Create database: `CREATE DATABASE assignment-msi;`
   - Run schema: `psql -U postgres -d assignment-msi -f ../database.sql`
   - All Password `password123`

4. Create `.env` file (see backend/README.md for details)

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:3000`
API docs available at `http://localhost:3000/api-docs`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Features

### Backend
- Express.js REST API
- JWT authentication
- Bcrypt password hashing with salt
- PostgreSQL database
- Swagger API documentation
- Protected routes middleware
- User management CRUD operations
- Profile management

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- Login and Register pages
- Profile page with edit and password change
- User management page with full CRUD
- User profile view page

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Profile (Protected)
- `GET /api/profile` - Get current user profile
- `PUT /api/profile` - Update profile
- `POST /api/profile/change-password` - Change password

### Users (Protected)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Documentation

- Backend API documentation: See `backend/README.md`
- Frontend documentation: See `frontend/README.md`
- API Swagger docs: `http://localhost:3000/api-docs` (when server is running)

## Development

Both backend and frontend support hot-reload during development:
- Backend: `npm run dev` (uses node --watch)
- Frontend: `npm run dev` (Vite HMR)

