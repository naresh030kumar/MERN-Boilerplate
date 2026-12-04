
# API Documentation

Base URL: `http://localhost:5000/api`

All request and response bodies use JSON unless otherwise specified.

## 1. Authentication APIs

### Register User

- **Method:** POST
- **Endpoint:** `/auth/register`
- **Authentication:** Not required

Request body:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

Success response: `201 Created`

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "USER_ID",
      "name": "Test User",
      "email": "test@example.com",
      "role": "user"
    },
    "token": "JWT_TOKEN"
  }
}
```

### Login User

- **Method:** POST
- **Endpoint:** `/auth/login`
- **Authentication:** Not required

Request body:

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

Success response: `200 OK`

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "USER_ID",
      "name": "Test User",
      "email": "test@example.com",
      "role": "user"
    },
    "token": "JWT_TOKEN"
  }
}
```

## 2. User APIs

### Get Current User

- **Method:** GET
- **Endpoint:** `/users/me`
- **Authentication:** Required

Header:

```http
Authorization: Bearer JWT_TOKEN
```

Success response: `200 OK`

```json
{
  "success": true,
  "data": {
    "id": "USER_ID",
    "name": "Test User",
    "email": "test@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2026-11-13T10:00:00.000Z"
  }
}
```

## 3. Admin APIs

### Admin Dashboard

- **Method:** GET
- **Endpoint:** `/admin/dashboard`
- **Authentication:** Required
- **Authorization:** Admin role required

Header:

```http
Authorization: Bearer ADMIN_JWT_TOKEN
```

Success response: `200 OK`

```json
{
  "success": true,
  "message": "Welcome to the Admin Dashboard"
}
```

A user with the `user` role receives `403 Forbidden`.

## 4. Health Check API

### Check Server Health

- **Method:** GET
- **Endpoint:** `/health`
- **Authentication:** Not required

Full URL:

`http://localhost:5000/api/health`

Success response: `200 OK`

```json
{
  "success": true,
  "message": "Server is healthy",
  "environment": "development",
  "timestamp": "2026-11-13T10:00:00.000Z"
}
```

## 5. Error Responses

| Status Code | Meaning |
|---|---|
| 400 | Bad Request / Validation Error |
| 401 | Authentication Required or Invalid Token |
| 403 | Forbidden / Insufficient Permissions |
| 404 | Resource or API Route Not Found |
| 409 | Conflict / Duplicate Email |
| 500 | Internal Server Error |

Example error response:

```json
{
  "success": false,
  "message": "Authentication required"
}
```

## 6. Authentication Flow

1. User registers with name, email, and password.
2. Backend validates the submitted data.
3. Password is hashed using bcrypt.
4. User information is saved in MongoDB.
5. User logs in using email and password.
6. Backend verifies the password and generates a JWT.
7. Client sends the JWT in the Authorization header for protected API requests.
8. Authentication middleware verifies the JWT.
9. Role middleware checks permissions for restricted endpoints.

## Notes

- Registration assigns the default `user` role.
- The admin dashboard endpoint is restricted to users with the `admin` role.
- Never share JWT tokens or passwords.
- The API rate limiter applies to requests under `/api`.
