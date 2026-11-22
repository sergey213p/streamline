<!-- BEGIN:nextjs-agent-rules -->

## About the Project

**Streamline** is a simple task manager web application built with Next.js, using HeroUI for UI components.

## Tech Stack

- **Framework**: Next.js (App Router)
- **UI Library**: HeroUI
- **Class utility**: clsx
- **Validation**: zod
- **Icons**: lucide-react
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth
- **Database & ORM**: PostgreSQL, Drizzle ORM (@better-auth/drizzle-adapter)

## Project Structure & Architecture

- `app/` - Next.js App Router pages and layouts.
- `components/` - Reusable UI components (atoms/molecules).
- `features/` - Feature-based modules (e.g., `tasks`, `auth`). Each feature has its own components, hooks, and server actions.
- `db/` - Drizzle schemas, migrations, and database connection.
- `lib/` - Shared utilities, helpers, and configs.

## Working with plans

Plan files are located in the `.plans/active` directory.

## In progress

- [ ] Task description with context
- [ ] Another task

## Completed

- [x] Completed task
- [x] Completed task

## Notes

- Technical solutions, open questions, blockers.

<!-- END:nextjs-agent-rules -->
