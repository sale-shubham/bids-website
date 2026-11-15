# CLAUDE.md — Project Intelligence Hub

This file is the single source of truth for Claude Code in this project. It lists every README path that must be kept in sync with the code. Whenever code, logic or a flow changes, update the relevant README in the same operation.

---

## Hard rules

1. **Never run a build locally.** `next build`, `npm run build`, `npm run preview` and `next start` write into `.next`, the same folder the user's running dev server uses, and crash it. Builds are left to the user and CI.
2. **Verify with `npm run check`** (ESLint with zero warnings, then `tsc --noEmit`). That is the gate.
3. Never use browser automation tools. Debug UI from code and compiled CSS, or ask for a screenshot.
4. Do not commit or push unless the user explicitly asks.

---

## Project type

**Framework:** Next.js (App Router, 16.x)
**Package manager:** npm
**Role:** public marketing site for NobleBid, an online auction platform. Server Components by default, no auth, no client data layer (no TanStack Query, zustand or axios). Client code is limited to small islands: the navbar menu, the theme toggle, scroll-reveal motion and the contact form.

Stack: Next.js App Router + React 19 + TypeScript + Tailwind CSS 4 + shadcn-style Radix primitives + `framer-motion` + `next-themes` + `zod` (contact form only).

Sibling repos (independent, same product):

| Repo | Role |
|---|---|
| `../bids-app` | logged-in auction app (browse, bid, sell, admin) on its own subdomain. Source of the branding tokens and logo copied here |
| `../bids-api` | REST backend, consumed here for auction teasers, public settings, legal pages and the contact form |

Some files here are copies of `bids-app`'s (design tokens, logo and favicons, `ui/button`, `formatINR`), not a shared package. Changing them here does not change the app. See `.claude/RULES.md` section 10.

---

## README registry

| Path | Covers |
|---|---|
| `README.md` | Human-facing overview, pages, env vars, dev commands |
| `PROJECT_STRUCTURE.md` | Live file tree, package conventions, versions |
| `AGENTS.md` | Agent registry and deployment summary |
| `.claude/RULES.md` | Standing rules: conventions, git workflow, env, cross-repo duplication |
| `readme/ARCHITECTURE.md` | Runtime, rendering model, env vars, consumed API endpoints, theming |
| `readme/SEO.md` | `pageMetadata()`, JSON-LD, sitemap and robots |
| `readme/DEPLOYMENT.md` | AWS Amplify setup, branches, domains, env vars per branch, CI |

---

## Sync rules for Claude

1. Before editing a file, read the relevant doc in `readme/`.
2. After editing, update that doc in the same operation. A stale README is a bug.
3. Route or flow change: update `readme/ARCHITECTURE.md` and `README.md` (pages table).
4. Metadata, sitemap, robots or JSON-LD change: update `readme/SEO.md`.
5. Dependency change or `src/` tree change: update `PROJECT_STRUCTURE.md`.
6. Deployment, env var or CI change: update `readme/DEPLOYMENT.md` and `.env.example`.
7. No per-directory READMEs inside `src/`.

---

## Non-negotiables for this repo

- Every route's `metadata` comes from `pageMetadata()` (`src/lib/seo.ts`). A hand-written `Metadata` object ships without a canonical URL.
- Every new marketing route is added to `SITE_ROUTES` (`src/constants/site.ts`) or it never appears in `sitemap.xml`.
- No hardcoded colors. Use the semantic tokens in `src/app/globals.css` through Tailwind classes, so dark mode keeps working.
- Links to `bids-app` are absolute `<a href>` built from `src/constants/urls.ts`. `next/link` cannot cross origins.
- Server fetches go through `src/lib/api.server.ts` and must fail soft (return `null`, hide the section) so an API outage never breaks a page.
- Components never read `process.env`; everything goes through `src/constants/`.

---

## Verification

Before reporting a change complete:

```
npm run check
```

CI (`.github/workflows/dev_build.yml`) runs lint, typecheck and a production build on every pull request to `dev` or `main`. The `pre-commit` hook checks the lock file, then runs lint and typecheck. Deployment is AWS Amplify (`amplify.yml`).

---

## Code quality guardrails

React Compiler lint rules are errors (`react-hooks/set-state-in-effect`, `refs`, `purity`). Derive state during render, use `useSyncExternalStore` for browser-only reads (see `ThemeToggle`), and keep `Date.now()` out of render (the home teasers take their clock from the API's `serverTime`).

Never silence the gate: no `eslint-disable`, no `@ts-ignore`, no `--no-verify`. Fix the cause.

Tailwind 4 is configured in `src/app/globals.css` (`@theme inline`). There is no `tailwind.config.ts`; do not add one.

---

## Rules reference

All standing instructions live in `.claude/RULES.md`. Read it at the start of every session.
