
# MERN Production Boilerplate

A reusable MERN Stack boilerplate built with React, TypeScript, Vite, Tailwind CSS, Node.js, Express, and MongoDB.

This project provides a structured foundation for building scalable web applications with authentication, authorization, API integration, and centralized error handling.

## Features

- React frontend with TypeScript and Vite
- Tailwind CSS for styling
- Node.js and Express backend with TypeScript
- MongoDB database integration using Mongoose
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization
- Protected frontend routes
- REST API architecture
- Controller-Service-Repository pattern
- Centralized error handling
- Environment variable validation
- API rate limiting and security middleware
- Redux Toolkit for state management
- TanStack Query for server-state management
- React Hook Form and Zod validation

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Redux Toolkit
- Axios
- TanStack Query
- React Hook Form
- Zod

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Zod
- Helmet
- CORS
- Morgan
- Express Rate Limit

## Project Structure

```text
mern-production-boilerplate/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── routes/
│       ├── hooks/
│       ├── context/
│       ├── services/
│       ├── store/
│       │   └── slices/
│       ├── queries/
│       ├── utils/
│       ├── constants/
│       ├── validations/
│       ├── types/
│       ├── config/
│       ├── styles/
│       ├── App.tsx
│       └── main.tsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── repositories/
│   │   ├── graphql/
│   │   ├── jobs/
│   │   ├── queues/
│   │   ├── events/
│   │   ├── templates/
│   │   ├── logs/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   └── uploads/
│
├── docs/
│   ├── API.md
│   └── ARCHITECTURE.md
│
├── package.json
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Community Server
- Visual Studio Code (recommended)

## Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd mern-production-boilerplate
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder using `.env.example` as a reference.

Configure the following variables:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mern_production_boilerplate
JWT_SECRET=your_random_secret_of_at_least_32_characters
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend URL: http://localhost:5000

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: http://localhost:5173

## Authentication

The application supports:

- User registration
- User login
- Secure password hashing using bcrypt
- JWT token generation and verification
- Protected API endpoints
- Protected frontend routes
- Role-based access control

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/users/me` | Get authenticated user |
| GET | `/api/admin/dashboard` | Admin-only endpoint |

### Example API Request

**Register**

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

**Login**

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

For protected endpoints, send the JWT token in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Running Production Builds

### Backend

```bash
cd server
npm run build
npm start
```

### Frontend

```bash
cd client
npm run build
```

## Documentation

Additional documentation is available in the `docs` folder:

- `API.md` – API endpoints and request details
- `ARCHITECTURE.md` – Application architecture and project design

## Security Notes

- Never commit `.env` files or expose secrets.
- Use a strong, randomly generated JWT secret.
- Passwords are stored as bcrypt hashes.
- Protected APIs require valid JWT authentication.
- Admin endpoints require the appropriate user role.
- Configure secure cookie-based authentication and HTTPS when hardening the application for production.

## License

This project is intended as a reusable development boilerplate and learning resource.
