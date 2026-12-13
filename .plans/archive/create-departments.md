# Create departments (settings)

## Context

- Target page `app/settings/departments/page.tsx` is a placeholder (centered "Отделы" text).
- DB (`db/schema.ts`) contains only Better Auth tables (`user`, `session`, `account`, `verification`). Migrations are generated with `drizzle-kit` into `db/migrations/`.
- There are no server actions yet; the form pattern to follow is `features/auth/components/login-form.tsx` (HeroUI `Form`/`TextField`/`Input`/`Label`/`FieldError` + React Hook Form + `zodResolver`).
- HeroUI v3 `Modal` anatomy: `Modal` → `Modal.Backdrop` → `Modal.Container` → `Modal.Dialog` → `Header`/`Body`/`Footer`.
- `/settings/*` is already protected by `app/settings/layout.tsx` (session + `superuser` only).

## Decisions

- Primary key: `uuid` with `defaultRandom()`.
- Department name is **unique** (user-friendly duplicate error).
- Show the list of saved departments on the page using a HeroUI `Table`.
- Branch: `feat/departments-creation`.

## Steps

- [x] **Step 1: Create and switch to branch**
  - `git checkout -b feat/departments-creation`

- [x] **Step 2: Add the `department` table (`db/schema.ts`)**
  - Import `uuid` from `drizzle-orm/pg-core`.
  - Add, following existing table style:
    - `id` — `uuid("id").primaryKey().defaultRandom()`
    - `name` — `text("name").notNull().unique()`
    - `createdAt` — `timestamp("created_at").defaultNow().notNull()`
    - `updatedAt` — `timestamp("updated_at").defaultNow().$onUpdate(() => new Date()).notNull()`

- [x] **Step 3: Generate and apply the migration**
  - `npm run db:generate` → new folder under `db/migrations/` with `migration.sql` + `snapshot.json`.
  - `npm run db:migrate`.

- [x] **Step 4: Feature module `features/departments/`**
  - `schemas.ts` — `departmentSchema` (`name`: `trim`, min 2, max 100, Russian messages) + `CreateDepartmentValues` type.
  - `actions.ts` (`"use server"`) — `createDepartment(input)`:
    - check session and `session.user.superuser` via `getServerSession()`;
    - validate with zod;
    - `db.insert(department).values({ name })`;
    - catch unique violation (SQLSTATE `23505`) → "Отдел с таким названием уже существует";
    - return `{ ok: true } | { ok: false, error: string }`.
  - `components/create-department-modal.tsx` (`"use client"`):
    - HeroUI `Modal` with a "Создать отдел" trigger button;
    - form with React Hook Form + `zodResolver`, HeroUI `TextField`/`Input`/`Label`/`FieldError`, "Отмена"/"Сохранить" buttons;
    - submit → server action; success → close modal + `router.refresh()`; error → `Alert` inside the modal.

- [x] **Step 5: Page `app/settings/departments/page.tsx`**
  - Convert to an async server component (`export const instant = false`), read departments from DB (`db.select().from(department).orderBy(...)`).
  - Header "Отделы" + `CreateDepartmentModal` on the right.
  - Below — HeroUI `Table` (`Table.ScrollContainer` → `Table.Content` → `Header`/`Body`) with columns "Название" and "Создан". Empty list → "Отделов пока нет".

- [x] **Step 6: Verification**
  - `npm run db:generate`, `npm run db:migrate`, `npm run lint`, `npm run build`.
  - Manual: as superuser open `/settings/departments` → "Создать отдел" → enter name → save → appears in the table; repeat the same name → duplicate error.

## Risks / notes

- No comments in code (project style); use `@/` path alias for internal imports.
- `unique()` on `name` requires graceful handling of Postgres error `23505` in the action.
- Commit message format: `🤖 [AI] feat: ...`.
