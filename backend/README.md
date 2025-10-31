# Backend API

Backend API built with Express.js, JWT authentication, Bcrypt for password hashing, and PostgreSQL database.

## Features

- **Authentication**: JWT-based authentication with login and registration
- **Profile Management**: CRUD operations for user profiles
- **User Management**: Full CRUD operations for managing users
- **Password Security**: Bcrypt with salt rounds (10) for secure password hashing
- **API Documentation**: Swagger/OpenAPI documentation

## Tech Stack

- Express.js
- JSON Web Tokens (JWT)
- Bcrypt
- PostgreSQL (pg)
- Swagger UI Express
- CORS
- dotenv

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Database Setup

1. Make sure PostgreSQL is installed and running
2. Create a database:
```sql
CREATE DATABASE assignment-msi;
```

3. Run the database schema from `database.sql`:
```bash
psql -U postgres -d assignment-msi -f ../database.sql
```

### 3. Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
DB_HOST=localhost
DB_PORT=5432
DB_NAME=assignment-msi
DB_USER=postgres
DB_PASSWORD=postgres
```

### 4. Run the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Profile (Protected)
- `GET /api/profile` - Get current user profile
- `PUT /api/profile` - Update current user profile
- `POST /api/profile/change-password` - Change password

### User Management (Protected)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update user by ID
- `DELETE /api/users/:id` - Delete user by ID

## API Documentation

Swagger documentation is available at:
```
http://localhost:3000/api-docs
```

## Authentication

Protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

The token is returned when you login or register.

