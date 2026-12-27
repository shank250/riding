# Riding

Rental platform (scooties, bikes, cars, homestays) where owners can list their own properties.

```
apps/api        NestJS 11 + Drizzle ORM + Neon Postgres (deploy to Render free)
apps/customer   Expo (iOS / Android / web) – customer app
apps/admin      Expo (iOS / Android / web) – owner/admin portal
packages/shared Zod schemas + types shared by all three
```

## Setup
1. `npm install`
2. `npm run build:shared`
3. Connect Neon (writes DATABASE_URL to `.env`): `neon init -y --agent claude-code --org-id org-silent-bird-35296463 --project-id dawn-math-33078237`
4. Copy `apps/api/.env.example` values (JWT_SECRET etc.) into `.env`; copy `apps/*/.env.example` to `.env` in each Expo app.
5. `npm run db:generate && npm run db:migrate`
6. `ADMIN_EMAIL=you@x.com ADMIN_PASSWORD=... npm run seed:admin -w @riding/api` (after `npm run build -w @riding/api`)
7. Run: `npm run api`, `npm run customer`, `npm run admin`

## Auth
Roles: `customer`, `owner`, `admin`. JWT bearer tokens. Customer app uses `/auth/customer/*`, admin portal uses `/auth/admin/*` (owners self-register; admins are seeded only). Use `@UseGuards(AuthGuard)` + `@Roles(...)` on future routes.

Photos: not yet wired – use external object storage (e.g. Cloudflare R2 free tier) with signed uploads.
