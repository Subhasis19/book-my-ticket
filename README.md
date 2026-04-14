# Book My Ticket

This project extends the Chai aur SQL starter into a backend-first movie ticket booking app with JWT authentication, protected booking endpoints, and PostgreSQL-backed seat ownership.

## Features

- User registration and login with hashed passwords
- JWT-protected booking endpoints
- Public seat listing that keeps the starter frontend working
- Transaction-safe seat booking with row locking to prevent duplicate bookings
- Bookings linked to the authenticated user
- Single mocked movie payload for the assignment

## Tech Stack

- Node.js
- Express
- PostgreSQL
- `pg`
- `bcryptjs`
- `jsonwebtoken`
- `dotenv`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` if you want to override the defaults.

3. Create the database and run the SQL bootstrap file:

```sql
\i db/setup.sql
```

The default local database settings match the starter project:

- Host: `localhost`
- Port: `5433`
- User: `postgres`
- Password: `postgres`
- Database: `sql_class_2_db`

4. Start the server:

```bash
npm start
```

The app runs on `http://localhost:8080` by default.

## Database Bootstrap Notes

`db/setup.sql` is idempotent. It:

- creates the `users` table
- creates the `seats` table if it does not already exist
- adds `booked_by_user_id` to `seats`
- keeps the original `name` and `isbooked` columns for backward compatibility
- seeds 20 seats only when the table is empty

## API Overview

### Public

- `GET /`
- `GET /seats`
- `GET /movies`

### Authentication

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

### Bookings

- `POST /bookings`
- `GET /bookings/me`
- `PUT /:id/:name` (legacy protected alias; the path name is ignored and the logged-in user name is used)

## Example Flow

Register:

```bash
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Aman\",\"email\":\"aman@example.com\",\"password\":\"secret123\"}"
```

Login:

```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"aman@example.com\",\"password\":\"secret123\"}"
```

Use the returned token as `Bearer <token>`.

Book a seat:

```bash
curl -X POST http://localhost:8080/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"seatId\":1}"
```

Fetch your bookings:

```bash
curl http://localhost:8080/bookings/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Legacy booking route:

```bash
curl -X PUT http://localhost:8080/1/ignored-name \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Response Notes

- `GET /seats` keeps the starter response shape with `id`, `name`, and `isbooked`
- `POST /bookings` returns `{ "seat": { "id": 1, "isbooked": 1, "name": "Aman" } }`
- `GET /bookings/me` returns only the seats booked by the authenticated user
- `GET /movies` returns a single mocked movie list for this assignment

## Validation and Errors

- registration and login require valid email format
- passwords must be at least 6 characters
- protected routes return `401` for missing or invalid JWTs
- duplicate email registration returns `409`
- duplicate seat booking returns `409`

## Important Assignment Notes

- Existing starter endpoints were preserved
- The booking flow now uses the authenticated user identity instead of trusting a name from the request path
- The frontend was intentionally left unchanged because this submission focuses on the backend as requested
