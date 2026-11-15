# .claude/RULES.md — Standing Instructions

Read this file at the start of every session. These rules apply to every task in this repository.

---

## 0. Never run a build

`next build`, `npm run build`, `npm run preview` and `next start` crash the user's running dev server (they share `.next`). Do not run them or any script that calls them. Verify with `npm run check`. Builds are for the user and CI.

---

## 1. Documentation sync (mandatory)

- Documentation lives in `readme/` plus the root `README.md`, `PROJECT_STRUCTURE.md`, `AGENTS.md` and `CLAUDE.md`.
- Before touching a file, read the matching doc. After a code change, update it.
- Route or flow change: `readme/ARCHITECTURE.md` and the pages table in `README.md`.
- Metadata, sitemap, robots, JSON-LD: `readme/SEO.md`.
- Deployment, env vars, CI: `readme/DEPLOYMENT.md` and `.env.example`.
- Dependency or `src/` tree change: `PROJECT_STRUCTURE.md`.
- A new doc must be registered in `CLAUDE.md`.
- No `README.md` files inside `src/`.

---

## 2. Package hygiene

Never add two packages that solve the same problem. Established choices:

| Concern | Use | Do NOT add |
|---|---|---|
| Styling | Tailwind CSS 4 + `cn()` (`clsx` + `tailwind-merge`) | MUI, Emotion, styled-components, CSS modules |
| Component variants | `class-variance-authority` | any other variant library |
| Primitives | `@radix-ui/*` (shadcn pattern, in `src/components/ui/`) | Headless UI, MUI, Mantine |
| Icons | `lucide-react` | FontAwesome, react-icons |
| Animation | `framer-motion` via `components/common/motion.tsx` | GSAP, react-spring, AOS |
| Theming | `next-themes` | hand-rolled theme context |
| Validation | `zod` (contact form only) | yup, joi |
| Sitemap / robots | native `app/sitemap.ts` and `app/robots.ts` | `next-sitemap` |
| Data fetching | `fetch` in server code (`lib/api.server.ts`); plain `fetch` in the contact form | axios, swr, TanStack Query, zustand |

Do not modify `package.json` without a reason, and document any new package in `PROJECT_STRUCTURE.md`.

---

## 3. Component and file conventions

- Default to **Server Components**. Add `'use client'` only for state, effects or browser events, and keep those files small leaf components.
- File names are `kebab-case.tsx`; exported components are `PascalCase`.
- Server-only fetch helpers are named `*.server.ts` and live in `src/lib/`.
- Directory roles:
  - `src/components/ui/`: generic primitives, no product knowledge
  - `src/components/common/`: cross-cutting pieces (motion, theme toggle, page hero, CTA band)
  - `src/components/layout/`: navbar, footer, logo
  - `src/components/home/`, `src/components/contact/`: page-specific pieces
  - `src/constants/`: static data and config, the only place that reads `process.env`
  - `src/lib/`: helpers, SEO builders, server fetches
- **No hardcoded colors.** Use the semantic tokens from `globals.css` through Tailwind classes. A raw hex or `rgb()` in a component is a bug.
- Every route's `page.tsx` exports `metadata` built with `pageMetadata()`.
- Add every marketing route to `SITE_ROUTES` in `src/constants/site.ts`.
- Links to the app are absolute `<a href>` built from `appLinks` in `src/constants/urls.ts`, never `next/link`.

---

## 4. Git workflow

- Branches: `main` (production) and `dev` (integration).
- Start a feature from `dev`: `git checkout -b feature/<name>`.
- **Never commit or push on the user's behalf** unless they explicitly ask.
- Conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`.
- The `pre-commit` hook runs the lock-file check, lint and typecheck. Never bypass it with `--no-verify`.
- Pull requests target `dev` (release PRs go `dev` to `main`). Describe summary, changes and testing. CI must be green. Never self-merge.

---

## 5. Code style

- Follow the existing pattern in the file you edit. Prefer explicit over clever.
- TypeScript strict; no `any` unless unavoidable.
- Comments explain why, not what.
- Reuse before creating: search `ui/`, `common/`, `lib/` and `constants/` first.
- Never silence the gate: no `eslint-disable`, no `@ts-ignore`, no rule downgrades.
- React Compiler rules are errors: derive state in render, use `useSyncExternalStore` for browser-only reads, no `Date.now()` or `Math.random()` during render.

---

## 6. Environment and config

- No secrets in this repo. It is a public site with no server-side auth. Anything that needs a secret belongs in `bids-api` or `bids-app`.
- Public config goes through `src/constants/`; components never read `process.env`.
- New variables go into `.env.example` with a comment, and into `readme/ARCHITECTURE.md` and `readme/DEPLOYMENT.md`.
- Never copy `.env` files from sibling repos.
- Endpoints consumed from `bids-api` are referenced in `readme/ARCHITECTURE.md`; keep that table accurate.

---

## 7. Testing

No test runner is configured. Do not add one without instruction. "Testing" means `npm run check` plus manual steps described in the PR.

---

## 8. Fail-soft data

Every server fetch returns `null` on failure and logs the cause. Pages must render without the API: hide optional sections, fall back to generic copy.

---

## 9. Cross-repo duplication

Design tokens in `globals.css`, the logo, favicons and OG image in `public/`, `components/ui/button.tsx`, `formatINR` and the legal slug list are **copied** from `bids-app` / `bids-api`, not shared. Changing them here does not change the other repos; say so in the PR. Do not add a workspace, shared package or submodule without instruction.

| Repo | Role | Docs entry point |
|---|---|---|
| `../bids-app` | logged-in auction app, own subdomain | `bids-app/CLAUDE.md` |
| `../bids-api` | REST backend | `bids-api/CLAUDE.md` |

Do not edit the sibling repos from here.
