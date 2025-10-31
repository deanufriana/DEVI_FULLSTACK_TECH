# Frontend - DEVI Fullstack Tech

Frontend application built with Vite, React, TypeScript, and Tailwind CSS.

## Features

- **Authentication Pages**: Login and Register
- **Profile Page**: View and edit profile information, change password
- **User Management**: Full CRUD operations with table view
- **User Profile View**: View individual user details
- **Responsive Design**: Built with Tailwind CSS

## Tech Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- React Router DOM
- Axios

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Variables (Optional)

Create a `.env` file in the frontend directory if you need to change the API URL:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Pages

- **Login** (`/login`) - User login page
- **Register** (`/register`) - User registration page
- **Profile** (`/profile`) - Current user profile with edit and change password
- **User Management** (`/users`) - List all users with CRUD operations
- **User Profile** (`/users/:id`) - View individual user profile

## Features

- Protected routes with authentication check
- Automatic token management
- Error handling and user feedback
- Responsive UI with Tailwind CSS
- Form validation
- Modal dialogs for create/edit operations

