# Add admin/user roles and redirect admins to /settings

## Context

- Auth is Better Auth (`better-auth@1.7.27`) with the `username` plugin; the Drizzle adapter maps `user`, `session`, `account`, `verification`.
- There is no role concept yet: `db/schema.ts` has no `role` field on `user`.
- Login (`features/auth/components/login-form.tsx`) always redirects to `/board`; `app/page.tsx` does the same for an existing session.
- `app/board/page.tsx` checks only that a session exists; `proxy.ts` is cookie-only and matcher is `["/board/:path*"]`.
- The only current user is created by `scripts/seed.ts` (`signUpEmail` with `STREAMLINE_USERNAME` / `STREAMLINE_PASSWORD`).
- The canonical way to get `admin`/`user` roles is the Better Auth **admin plugin** (`better-auth/plugins`), which adds a `role` field plus `banned` / `banReason` / `banExpires` on `user` and `impersonatedBy` on `session`.

## Decisions

- Use the Better Auth **admin plugin** (roles `admin` and `user`, built-in permission checks, typed `session.user.role`).
- `/settings` content: placeholder mirroring `/board` (header "Настройки" + `LogoutButton`, placeholder in `main`).
- Admins are **not** allowed on `/board`: opening `/board` as an admin redirects to `/settings`.

## Steps

- [x] **Step 1: Commit current work**
  - Stage and commit the existing working-tree changes with `🤖 [AI] chore: ...` before starting, so the plan changes stay isolated.

- [x] **Step 2: Enable the admin plugin**
  - `features/auth/auth.ts`:
    - Import `admin` from `better-auth/plugins`.
    - `plugins: [username(), admin(), nextCookies()]`.
  - `features/auth/auth-client.ts`:
    - Import `adminClient` from `better-auth/client/plugins`.
    - `plugins: [usernameClient(), adminClient()]`.

- [x] **Step 3: Update the Drizzle schema (`db/schema.ts`)**
  - `user` — add:
    - `role: text("role").default("user")`
    - `banned: boolean("banned").default(false)`
    - `banReason: text("ban_reason")`
    - `banExpires: timestamp("ban_expires")`
  - `session` — add:
    - `impersonatedBy: text("impersonated_by")`
  - Field names/defaults must match the plugin schema in `node_modules/better-auth/dist/plugins/admin/schema.mjs`.

- [x] **Step 4: Generate and apply the migration**
  - `npm run db:generate` → new folder under `db/migrations/`.
  - `npm run db:migrate`.
  - (Alternative for local dev only: `npm run db:push`.) Prefer generate + migrate since the project keeps migration folders.

- [x] **Step 5: Make the seeded user an admin (`scripts/seed.ts`)**
  - After `signUpEmail`, set `role = "admin"` for the created user.
  - In the "already exists" branch, update the existing user's `role = "admin"` (idempotent) via `db.update(user).set({ role: "admin" }).where(eq(user.id, result.user.id))` or by email.
  - Import the needed helpers (`eq`, `user`) from `drizzle-orm` / `@/db/schema`.

- [x] **Step 6: Role-based redirects**
  - `features/auth/components/login-form.tsx`: on success redirect to `data.user.role === "admin" ? "/settings" : "/board"`. The `signIn.username` result already carries the user from the admin plugin.
  - `app/page.tsx`: when a session exists, redirect admins to `/settings`, others to `/board`.
  - `app/board/page.tsx`: add `if (session.user.role === "admin") redirect("/settings")` right after the existing session check.

- [x] **Step 7: Add `/settings`**
  - New `app/settings/page.tsx` (server component, `export const instant = false`):
    - No session → `redirect("/")`.
    - `role !== "admin"` → `redirect("/board")`.
    - Markup mirrors `/board`: header with title "Настройки" + `LogoutButton`, `main` with a placeholder.

- [x] **Step 8: Protect `/settings` in `proxy.ts`**
  - `matcher: ["/board/:path*", "/settings/:path*"]`.
  - Role check stays in the pages — the cookie-only proxy cannot read the role.

- [x] **Step 9: Verification**
  - `npm run db:generate`, `npm run db:migrate`, `npm run db:seed`.
  - `npm run lint`, `npm run build`.
  - Manual: log in as the seeded admin → lands on `/settings`; visiting `/board` redirects to `/settings`; a `user`-role account lands on `/board`.

## Risks / notes

- `banned` / `banReason` / `banExpires` / `impersonatedBy` are required for the admin plugin schema even if ban/impersonation aren't used yet.
- Existing rows get `default("user")`; the seed step promotes the current user to `admin`.
- `proxy.ts` remains a coarse cookie check; real authorization is enforced in the server components.
- `session.user.role` only becomes typed after the plugin is registered — add plugins before touching the pages.
