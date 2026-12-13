<!-- BEGIN:nextjs-agent-rules -->

## About the Project

**Streamline** is a simple task manager web application built with Next.js, using HeroUI for UI components.

## Tech Stack

- **Framework**: Next.js (App Router)
- **UI Library**: HeroUI
- **Class utility**: clsx
- **Validation**: zod
- **Forms**: React Hook Form (with @hookform/resolvers/zod)
- **Icons**: lucide-react
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth
  - **Adapter**: @better-auth/drizzle-adapter
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Migration Tool**: Drizzle Kit
- **Database Driver**: pg
- **Environment Variables**: dotenv

## Project Structure & Architecture

- `app/` - Next.js App Router pages and layouts.
- `app/api/` - Next.js Route Handlers (API endpoints). E.g., `app/api/auth/[...all]/route.ts` exposes all Better Auth routes via `toNextJsHandler(auth)`.
- `components/` - Reusable UI components (atoms/molecules).
- `features/` - Feature-based modules (e.g., `tasks`, `auth`). Each feature has its own components, hooks, and server actions.
- `db/` - Drizzle schemas, migrations, and database connection.
- `lib/` - Shared utilities, helpers, and configs.
- `scripts/` - Standalone Node scripts executed with `tsx` (e.g., `scripts/seed.ts`, run via `npm run db:seed`).

## Common Commands

- `npm run dev` — start dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — start production build
- `npm run lint` — run ESLint checks
- `npm run db:generate` — generate SQL migrations from Drizzle schema
- `npm run db:migrate` — apply migrations
- `npm run db:push` — push schema directly to DB (for local development)
- `npm run db:studio` — open Drizzle Studio
- `npm run db:seed` — seed database with an initial user (`tsx scripts/seed.ts`)

## Environment Variables

Environment files:

- `.env` — production environment
- `.env.example` — template with all required variables (safe to commit, no real secrets)

Required variables:

- `BETTER_AUTH_SECRET` — Secret key for Better Auth (generate via `openssl rand -base64 32`)
- `BETTER_AUTH_URL` — Base URL of the application (e.g., `http://localhost:3000`)
- `POSTGRES_USER` — PostgreSQL database user
- `POSTGRES_PASSWORD` — PostgreSQL database password
- `DATABASE_URL` — Full PostgreSQL connection string (e.g., `postgresql://user:password@localhost:5432/streamline`)
- `PGADMIN_DEFAULT_EMAIL` — pgAdmin default login email (for local dev)
- `PGADMIN_DEFAULT_PASSWORD` — pgAdmin default login password (for local dev)
- `STREAMLINE_USERNAME` — Username for the seeded initial user
- `STREAMLINE_PASSWORD` — Password for the seeded initial user

All environment variables must be typed and validated via `zod` in `lib/env.ts`.

# Code Style Rules

- **No comments**: Do NOT write explanatory comments, inline comments, block comments, or TODO/FIXME markers in code files unless explicitly requested by the user. Let the code speak for itself through clear naming and structure.
- **Imports**: Always use the `@/` path alias for internal imports (e.g., `@/components/ui/button`, `@/features/tasks/...`, `@/lib/env`). Do not use relative paths such as `./` or `../`.

# Branch Rules

- **Base branch**: New branches are always created from `develop`, never from `main`.
- **No pushing to `main`**: Never push to `main` directly; changes reach `main` only through pull requests.
- **Naming**: `<type>/<short-description>` (e.g., `feat/departments-creation`, `fix/empty-task-list`).

# Commit Rules

- **Language**: Commits are written in English.
- **Prefix**: Every commit message must start with the emoji and text tag `🤖 [AI]`.
- **Format**: `🤖 [AI] <type>: <message>`
  - `<type>` — one of: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`
  - `<message>` — short description in the imperative mood, lowercase, no trailing period
- **Examples**:
  - `🤖 [AI] feat: add task filtering by status`
  - `🤖 [AI] fix: handle empty task list on dashboard`

## Working with plans

Plan files are located in the `.plans/active` directory.
Before executing a plan, ask the user which plan from `.plans/active` to execute now.
After successful completion of a plan, the plan file is moved to the `.plans/archive/` directory.

## In progress

- [ ] Task description with context
- [ ] Another task

## Completed

- [x] Completed task
- [x] Completed task

<!-- END:nextjs-agent-rules -->
