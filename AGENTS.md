# AGENTS.md

Rental platform (scooties, bikes, cars, homestays; owners can list their own). **Running costs must stay very low** (Neon free, Render free, no paid services without asking).

## Layout
- `apps/api` – NestJS 11 + Drizzle ORM + Neon Postgres. Deployed on Render.
- `apps/customer` – Expo (iOS/Android/web), renter app. Calls `/auth/customer/*`.
- `apps/admin` – Expo (iOS/Android/web), owner/admin operations portal. Calls `/auth/admin/*`.

## Hard rules
1. **No code sharing between backend and frontends.** No shared package, no cross-app imports. Each app owns its types; the API contract is duplicated by hand (`apps/*/src/lib/types.ts`, `apps/api/src/auth/auth.types.ts`). Reason: the backend must be easy to decouple/move later.
2. **Roles are enforced in the API** (`AuthGuard` + `@Roles()`), never only by hiding UI. Roles: `customer`, `owner`, `admin`. Admins are seeded, never self-registered.
3. **Stable versions only.** Don't bump majors casually (e.g. stay on NestJS 11, TypeScript ~6.0). Install Expo packages with `npx expo install` so versions match the SDK.
4. Never print or commit secrets. `.env` is gitignored; `.env.example` files document variables.
5. Photos go to external object storage, never the DB or Render disk.

## Commands
- `npm install` (root, workspaces)
- `npm run api` / `customer` / `admin` – dev servers
- `npm run db:generate` then `npm run db:migrate` – after editing `apps/api/src/db/schema.ts`
- `npm run typecheck` – all apps; run before finishing any task
- `npm run build -w @riding/api` – API build

## Conventions
- API: one Nest module per feature under `apps/api/src/<feature>/`; validate bodies with zod via `ZodPipe`; tables in `src/db/schema.ts`; keep DB pool small.
- Expo: Expo Router, routes in `src/app/` only, other code in `src/lib` / `src/components`. Check the Expo docs for the installed SDK before using APIs (`npx @expo/agent-cli docs:search <query>` or https://docs.expo.dev/llms.txt) — don't rely on memory.
- Database: Neon project `dawn-math-33078237` (org `org-silent-bird-35296463`). Use `DATABASE_URL_UNPOOLED` for migrations, pooled `DATABASE_URL` at runtime.

## Skills / tooling to use
- Neon work: Neon skills/MCP (install with `neon init -y --agent claude-code --org-id org-silent-bird-35296463 --project-id dawn-math-33078237`, needs `neon login`).
- Expo work: the Expo agent CLI/docs above.
- Before finishing: `/code-review` on the diff; `/simplify` for cleanup.
