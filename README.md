# Finance Data Processing & Access Control Backend

A robust backend system for managing financial records with Role-Based Access Control (RBAC).

## Features
- **User Management**: Create and manage users with specific roles.
- **RBAC**: Three roles defined:
  - `Viewer`: Can only read financial records.
  - `Analyst`: Can read records and access aggregated summary/insights.
  - `Admin`: Full management access (CRUD on records, user status/role management).
- **Financial Records**: Support for Income/Expense tracking with categories and date filtering.
- **Advanced Querying**:
  - **Pagination**: `page` and `limit` support.
  - **Search**: Keyword search across notes and categories.
  - **Soft Delete**: Records are marked as deleted instead of being permanently removed.
- **Dashboard APIs**: Aggregated data for Total income, expenses, balance, and monthly trends.
- **Security**:
  - **JWT Auth**: Session-less authentication.
  - **Rate Limiting**: Protection against brute-force/DOS attacks (100 req/min).
- **Validation**: Strict input validation using Zod schemas.


## Tech Stack
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: SQLite
- **ORM**: Prisma
- **Validation**: Zod
- **Auth**: JWT & Bcrypt

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Migration & Seed**:
   ```bash
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```
   *Note: This creates three default users:*
   - Admin: `admin@finance.com` / `password123`
   - Analyst: `analyst@finance.com` / `password123`
   - Viewer: `viewer@finance.com` / `password123`

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

## Interactive API Documentation (Swagger)
While the server is running, you can access the live, interactive API documentation at:
- **URL**: `http://localhost:3001/api-docs`
- **Features**: Test endpoints directly from the browser, explore schemas, and check security requirements.

## API Documentation


### Auth
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and receive JWT token.

### Financial Records (Protected)
- `GET /api/records`: Fetch records. Supports query params:
  - `startDate`, `endDate`: ISO Date strings
  - `type`: `INCOME` or `EXPENSE`
  - `category`: String filter
  - `search`: Keyword search in notes/category
  - `page`: Page number (default 1)
  - `limit`: Records per page (default 10)
- `GET /api/records/:id`: Fetch a specific record (excludes soft-deleted).
- `POST /api/records`: Create a new record (Admin only).
- `PUT /api/records/:id`: Update a record (Admin only).
- `DELETE /api/records/:id`: **Soft-delete** a record (Admin only). Marked as deleted but preserved in DB.


### Dashboard (Protected)
- `GET /api/summary`: Get dashboard totals and recent activity (Analyst/Admin only).
- `GET /api/trends`: Get monthly income vs expense trends (Analyst/Admin only).

### User Management (Admin only)
- `GET /api/users`: List all users.
- `PATCH /api/users/:id/status`: Update user status (`ACTIVE` / `INACTIVE`).
- `PATCH /api/users/:id/role`: Update user role (`VIEWER` / `ANALYST` / `ADMIN`).

## Design Decisions
- **Prisma + SQLite**: Chosen for simplicity of setup and type-safety.
- **Middleware-based RBAC**: `authorize` middleware used to enforce role checks per route.
- **Singleton DB Client**: Centralized Prisma instance to manage connections.
- **Zod Validation**: Decoupled validation logic from controllers for cleaner code.
