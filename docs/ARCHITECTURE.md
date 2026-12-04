
# System Architecture

## 1. Project Overview

This project follows a modular MERN Stack architecture.

The frontend is built using React, TypeScript, Vite, and Tailwind CSS.

The backend uses Node.js, Express, TypeScript, and MongoDB with Mongoose.

The application separates responsibilities into different layers to improve maintainability, reusability, and scalability.

## 2. High-Level Architecture

```text
              USER
                |
                v
       REACT FRONTEND
      (TypeScript + Vite)
                |
                v
        REACT ROUTER
                |
                v
       FRONTEND SERVICES
          (Axios API)
                |
                v
          EXPRESS API
                |
                v
       AUTHENTICATION
         MIDDLEWARE
                |
                v
       ROLE AUTHORIZATION
         MIDDLEWARE
                |
                v
          CONTROLLER
                |
                v
           SERVICE
                |
                v
         REPOSITORY
                |
                v
          MONGODB
          (Mongoose)
```

## 3. Frontend Architecture

The frontend follows a component-based structure.

### Main Directories

| Directory | Responsibility |
|---|---|
| `components/` | Reusable UI components |
| `pages/` | Application pages |
| `layouts/` | Shared page layouts |
| `routes/` | Application routing and protected routes |
| `hooks/` | Custom React hooks |
| `context/` | React context providers |
| `services/` | Backend API communication |
| `store/` | Redux Toolkit state management |
| `queries/` | Server-state and query management |
| `utils/` | Helper functions |
| `constants/` | Application constants |
| `validations/` | Form validation schemas |
| `types/` | TypeScript types |
| `config/` | Frontend configuration |
| `styles/` | Global styles and Tailwind CSS |

### Frontend Authentication Flow

1. User opens the login page.
2. User enters email and password.
3. React Hook Form handles the form.
4. Zod validates the submitted data.
5. Axios sends the login request to the backend.
6. Backend returns user information and JWT.
7. Redux stores the authentication state.
8. Authentication details are persisted in localStorage.
9. Protected routes check the authentication state before displaying the dashboard.

## 4. Backend Architecture

The backend follows a layered architecture.

### Main Layers

#### Routes

Routes define API endpoints and connect them to controllers.

Example:
- `authRoutes.ts`
- `userRoutes.ts`
- `adminRoutes.ts`

#### Middlewares

Middleware functions execute before controllers.

Responsibilities include:
- JWT authentication
- Role-based authorization
- Centralized error handling

#### Controllers

Controllers handle HTTP requests and responses.

They receive validated input, call services, and return API responses.

#### Services

Services contain the main business logic.

Examples:
- User registration
- Password verification
- JWT generation
- Login processing

#### Repositories

Repositories communicate with MongoDB through Mongoose models.

They handle database operations such as creating users and finding users by email or ID.

#### Models

Models define the structure of MongoDB documents.

Example: `User.ts`

The User model contains:
- Name
- Email
- Password
- Role
- Account status
- Created and updated timestamps

## 5. Authentication and Authorization

### Authentication

Authentication verifies the identity of a user.

The application uses:
- bcryptjs for password hashing
- JSON Web Tokens for authentication
- Authentication middleware for protected APIs

### Authorization

Authorization controls which resources a user can access.

The application uses role-based authorization.

Example:

```ts
authMiddleware,
allowRoles("admin")
```

Only authenticated users with the `admin` role can access the admin dashboard endpoint.

### HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Permission denied |
| 404 | Resource not found |
| 500 | Server error |

## 6. Database Architecture

MongoDB is used as the database.

Mongoose provides:
- Schema definition
- Data validation
- Database operations
- Model-based data access

The User collection stores registered user information.

Passwords are hashed before storage and are never returned in normal user queries.

## 7. Error Handling

The backend uses centralized error handling.

The `errorMiddleware.ts` file handles:
- Application errors
- Mongoose validation errors
- Invalid database IDs
- Duplicate database values
- Unexpected server errors

This provides consistent error responses across the API.

## 8. Security Architecture

The project includes:
- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control
- Helmet security headers
- CORS configuration
- API rate limiting
- Environment variable validation
- Protected API endpoints

For production deployment, HTTPS, secure HttpOnly cookies, and additional security review should be considered.

## 9. Application Startup

### Backend

The `server.ts` file:
1. Loads validated environment configuration.
2. Connects to MongoDB.
3. Starts the Express server.

### Frontend

The `main.tsx` file:
1. Initializes the React application.
2. Configures Redux.
3. Configures TanStack Query.
4. Initializes React Router.
5. Loads global CSS and Tailwind styles.

## 10. Design Benefits

This architecture provides:

- Separation of concerns
- Reusable components
- Easier debugging
- Maintainable code
- Scalable backend structure
- Centralized authentication and error handling
- Independent frontend and backend development
