# TaskFlow – Backend

## Overview

TaskFlow is a full-stack task and project management application designed to help individuals and teams organize projects, manage tasks, track progress, and collaborate effectively.

This repository contains the backend application, built using **NestJS and TypeScript**.

The primary goal is to develop a scalable, maintainable, and production-ready backend while exploring modern backend engineering concepts, architectural patterns, and best practices.

This project is also a hands-on learning initiative focused on understanding how real-world backend systems are designed, implemented, tested, optimized, and deployed.

## Technology Stack

| Technology        | Purpose                        |
| ----------------- | ------------------------------ |
| NestJS            | Backend application framework  |
| Node.js           | JavaScript runtime             |
| TypeScript        | Type-safe development          |
| PostgreSQL        | Relational database            |
| Prisma ORM        | Database access and migrations |
| REST API          | Client-server communication    |
| JWT               | Authentication                 |
| class-validator   | Request validation             |
| Swagger / OpenAPI | API documentation              |
| Jest              | Unit and integration testing   |
| Docker            | Containerization               |

_Technology choices and versions will be verified against their official documentation during implementation._

## Project Objectives

The backend will provide a reliable API to support the following capabilities:

- User registration and authentication.
- User profile management.
- Project creation and management.
- Project membership and collaboration.
- Task creation, assignment, and management.
- Task priorities, statuses, and deadlines.
- Comments and discussions.
- Labels and task categorization.
- Notifications and activity tracking.
- Dashboard and productivity analytics.

## Planned Features

### 1. Authentication and Authorization

- User registration and login.
- Password hashing and secure credential storage.
- JWT-based authentication.
- Access control and role-based permissions.
- Refresh token management.
- Protected API endpoints.

### 2. User Management

- User profile management.
- Update profile information.
- Manage account settings.
- Retrieve user information.

### 3. Project Management

- Create, update, and delete projects.
- Retrieve projects.
- Add and remove project members.
- Manage project-level permissions.

### 4. Task Management

- Create, update, and delete tasks.
- Assign tasks to users.
- Set task priorities.
- Manage task statuses.
- Set due dates.
- Search, filter, sort, and paginate tasks.

### 5. Collaboration

- Add comments to tasks.
- Manage task labels.
- Track project activities.
- Notify users about relevant changes.

### 6. Advanced Features

- Background job processing.
- Email notifications.
- Caching with Redis.
- File attachments.
- Real-time notifications.
- Dashboard analytics.

## Architecture

The backend will follow a **modular monolith architecture** using NestJS.

Business capabilities will be organized into independent modules, keeping responsibilities separated and making the application easier to maintain and extend.

### Planned Project Structure

```text
src/
├── common/
│   ├── decorators/
│   ├── filters/
│   ├── guards/
│   ├── interceptors/
│   └── pipes/
│
├── config/
│
├── database/
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── projects/
│   ├── tasks/
│   ├── comments/
│   └── notifications/
│
├── app.module.ts
└── main.ts
```

The structure will evolve as the application grows. Additional abstractions will be introduced when justified by actual requirements.

### Architectural Principles

- Separation of concerns.
- Modular application design.
- Dependency injection.
- Single responsibility principle.
- Centralized exception handling.
- DTO-based request validation.
- Secure authentication and authorization.
- Consistent API responses.
- Testable and maintainable business logic.

## Database Design

PostgreSQL will be used as the primary relational database, with Prisma ORM for database access and schema management.

Planned entities include:

- Users
- Projects
- Project Members
- Tasks
- Comments
- Labels
- Task Labels
- Activity Logs
- Notifications

Database design will focus on proper relationships, constraints, indexing, transactions, and query optimization.

### Prisma & PostgreSQL Setup Steps

1. **Configure `.env` with a TCP PostgreSQL URL**
   - This project uses Prisma ORM 7 with `@prisma/adapter-pg` (`pg.Pool`), which requires a standard `postgresql://` or `postgres://` TCP URL (not a `prisma+postgres://` Accelerate URL):
     ```env
     DATABASE_URL="postgresql://<user>@localhost:5432/<database>"
     ```
   - For local `prisma migrate dev`, the database role must have `CREATEDB` permission so Prisma can create its temporary shadow database (for example: `ALTER ROLE <user> CREATEDB;`).

2. **Generate the Prisma Client**
   - After cloning or editing `prisma/schema.prisma`, generate the typed client into `src/generated/prisma`:
     ```bash
     npx prisma generate
     ```

3. **Create and apply migrations**
   - Adding or modifying models in `prisma/schema.prisma` only updates the schema definition — PostgreSQL tables are not created or altered until a migration runs:
     ```bash
     npx prisma migrate dev --name <describe_change>
     ```
   - **`--name`** is a descriptive label for the change. Prisma prefixes it with a timestamp to create the migration folder under `prisma/migrations/` (for example, `--name init` creates `prisma/migrations/<timestamp>_init/migration.sql`) and records it in `_prisma_migrations`. If omitted, Prisma prompts interactively.
   - For production/CI environments, apply already-committed migrations without creating new ones:
     ```bash
     npx prisma migrate deploy
     ```

4. **Startup and readiness verification**
   - `PrismaService` checks `DATABASE_URL` and runs `SELECT 1` during `onModuleInit()` so startup fails fast if PostgreSQL is unreachable.
   - `GET /api/health/ready` checks PostgreSQL connectivity alongside memory and disk thresholds.

## API Design

The backend will expose RESTful APIs.

Example endpoint structure:

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| POST   | /api/auth/register | Register a user     |
| POST   | /api/auth/login    | Authenticate a user |
| GET    | /api/users/me      | Get current user    |
| POST   | /api/projects      | Create a project    |
| GET    | /api/projects      | Retrieve projects   |
| POST   | /api/tasks         | Create a task       |
| GET    | /api/tasks         | Retrieve tasks      |
| PATCH  | /api/tasks/:id     | Update a task       |
| DELETE | /api/tasks/:id     | Delete a task       |

API contracts will be documented using Swagger / OpenAPI.

## Development Roadmap

The application will be developed incrementally.

### Phase 1 – Foundation

- Initialize NestJS application.
- Understand NestJS modules, controllers, and providers.
- Configure environment variables.
- Establish project architecture.
- Configure PostgreSQL and Prisma.
- Implement health-check endpoint.

### Phase 2 – Database and Core Backend

- Design database schema.
- Create Prisma models and migrations.
- Implement CRUD operations.
- Introduce DTOs and validation.
- Implement centralized exception handling.
- Understand transactions and database relationships.

### Phase 3 – Authentication and Security

- User registration and login.
- Password hashing.
- JWT authentication.
- Guards and custom decorators.
- Role-based access control.
- Security best practices.

### Phase 4 – Business Features

- Project management.
- Task management.
- Project membership.
- Comments and labels.
- Search, filtering, and pagination.

### Phase 5 – Advanced Backend Engineering

- Caching with Redis.
- Background jobs and queues.
- Notifications.
- File uploads.
- Performance optimization.
- Database indexing.

### Phase 6 – Testing and Production Readiness

- Unit testing.
- Integration testing.
- End-to-end testing.
- API documentation.
- Logging and monitoring.
- Docker and deployment.
- CI/CD pipeline.

## Engineering Practices

Throughout development, we will focus on:

- Writing clean and readable TypeScript.
- Following official framework documentation.
- Using appropriate design patterns.
- Writing tests alongside features.
- Handling edge cases and failures.
- Applying security best practices.
- Reviewing performance and scalability.
- Maintaining meaningful Git commits.

## Learning Approach

This project will be developed through hands-on implementation rather than simply following tutorials.

For each feature, the development process will involve:

1. Understanding the requirement.
2. Evaluating architectural approaches.
3. Designing the implementation.
4. Writing the code.
5. Testing the functionality.
6. Reviewing edge cases and trade-offs.
7. Refactoring and optimizing where necessary.

Official documentation will be the primary reference for framework APIs, tooling, and implementation decisions.

## Project Status

**Status:** In Development

The backend foundation is being established. Features will be implemented progressively as part of the development roadmap.

---

**TaskFlow Backend** – Building a production-oriented backend while mastering modern backend engineering with NestJS.
