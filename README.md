# Forhemit

Monorepo for Forhemit's consolidated Next.js web application (public marketing site, `/admin` workspace, and `/portal` client/broker/lender portals on `www.forhemit.com`), plus the shared packages it runs on.

## Repository layout

```
├── apps/
│   └── marketing/    # Consolidated Next.js app — public marketing, /admin, and /portal
├── packages/
│   ├── shared/       # Shared types, hooks, utilities (@forhemit/shared)
│   └── convex/       # Convex backend functions + schema (@forhemit/convex)
├── resources/
│   └── ai-visibility-audit-evidence-log/   # Free, ungated evidence-log template
└── docs/             # Architecture decisions, deployment guides, project status
```

## Free AI visibility resource

- [AI Visibility Audit Evidence Log](resources/ai-visibility-audit-evidence-log/) — Free, ungated 18-field CSV template with 12 neutral buyer-prompt starters for recording AI answer-engine mentions, citations, competitors, and factual accuracy.

## Tech stack

| Layer | Technology |
|-------|-----------|
| Web app | Next.js, React 19, Tailwind CSS, Radix UI (`apps/marketing`) |
| Backend | Convex (realtime database + serverless functions) |
| Auth | Supabase Auth (magic link + TOTP MFA + role/portal claims) |
| Deployment | Vercel (`forhemit-coming`, `www.forhemit.com`), Convex Cloud (backend) |
| Package manager | pnpm 10 (pinned via `packageManager`) |
| Build | Turborepo |

## Getting started

### Prerequisites

- Node.js 20+
- pnpm 10 (Corepack picks it up from `packageManager`; install with `corepack enable`)
- Convex account ([convex.dev](https://convex.dev))
- Supabase project ([supabase.com](https://supabase.com))

### Installation

```bash
git clone <repo-url>
cd ForhemitComing
pnpm install

# Environment
cp apps/marketing/.env.example apps/marketing/.env.local
# Edit .env.local with your keys

pnpm dev
```

### Environment variables

`apps/marketing/.env.example` lists the required variables, including Convex URLs (`NEXT_PUBLIC_CONVEX_URL`, `NEXT_PUBLIC_CONVEX_SITE_URL`), Supabase auth/server keys, Resend, Stripe, UploadThing, Unsplash, and Sentry.

## Development

```bash
pnpm dev              # start the app via Turborepo
pnpm build            # build all packages
pnpm lint             # lint all packages
pnpm test             # run tests
pnpm convex:dev       # local Convex development
pnpm convex:deploy    # deploy the Convex backend

# Type check the web app
pnpm --filter forhemit-coming-soon exec tsc --noEmit
```

### Shared package pattern

Shared code lives in `packages/shared` and is imported via:

```typescript
import { ... } from '@forhemit/shared/features/<feature-name>';
```

Feature areas shared through `@forhemit/shared`: CRM, deal flow, ESOP partners, lender QA tracker, fee schedules, and the ESOP repayment model. See `docs/design/` for extraction patterns and conventions.

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment instructions. In short: `apps/marketing` deploys on Vercel (`www.forhemit.com`); the Convex backend deploys with `pnpm convex:deploy`.

## Documentation

- [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) — current project status dashboard
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — deployment guide
- [docs/LOCAL_DEV.md](docs/LOCAL_DEV.md) — local development setup
- [docs/ADR-001-turborepo-monorepo.md](docs/ADR-001-turborepo-monorepo.md) — architecture decision record
- [docs/SENTRY_SETUP.md](docs/SENTRY_SETUP.md) — error monitoring setup
- [docs/roadmap.md](docs/roadmap.md) — feature roadmap

## License

Proprietary — Forhemit, Inc.
