# Next.js Boilerplate

A reusable Next.js 16 (App Router) frontend starter with auth, a dashboard shell,
a typed API/data layer, and the UI + tooling most apps need.

## What's included

- **Auth** — email/password + Google login, forgot/reset password, client-side `AuthGuard`, token persisted via Zustand
- **Dashboard shell** — Mantine `AppShell` with a collapsible sidebar + header (single-tenant)
- **API layer** — typed service/config/response-handler pattern under `src/api` (no data-fetching lib lock-in)
- **State** — Zustand stores (`authStore`, `themeStore`, `sidebarStore`)
- **UI** — Mantine + shadcn/radix primitives (`src/components/ui`) + Tailwind v4
- **Analytics** — Mixpanel provider + `useMixpanel` (env-gated)
- **Theming** — light/dark theme provider + toggle
- **Utilities** — date/email/phone/enum formatting helpers, media upload hook, toast

## Stack

Next.js 16 · React 19 · TypeScript · Mantine · shadcn/radix · Tailwind v4 · Zustand · Mixpanel

## Getting started

```bash
pnpm install
cp .env.example .env      # fill in API URLs + optional Google/Mixpanel keys
pnpm dev
```

App runs at `http://localhost:3000`. The root path redirects to `/dashboard`
(which requires auth and redirects to `/login` when signed out).

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Dev server (turbopack) |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | ESLint |
| `pnpm test` | Run unit tests (vitest) |

## Environment

All public env vars are prefixed `NEXT_PUBLIC_` (see `.env.example`):
API base URLs, optional Google OAuth client ID, optional Mixpanel token.

## Deployment

Configured for [Fly.io](https://fly.io) via GitHub Actions (`.github/workflows/fly-deploy.yml`):
`dev` → `fly.staging.toml`, `main` → `fly.production.toml`. Rename the `app` names,
set real URLs in the toml `[build.args]`/`[env]`, and add the `FLY_API_TOKEN` /
`FLY_API_TOKEN_STAGING` repo secrets before your first deploy.
