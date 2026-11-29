# AGENTS.md — Agent registry

Instructions for AI coding agents working in `bids-website`. `CLAUDE.md` is the authoritative hub; this file is the short version.

## Read first

1. `CLAUDE.md` (hard rules and README registry)
2. `.claude/RULES.md` (standing conventions)

## Hard rules

- Never run `next build`, `npm run build`, `npm run preview` or `next start`. They crash the running dev server. Verify with `npm run check`.
- Do not commit or push unless asked.
- Do not edit the sibling repos (`../bids-app`, `../bids-api`) from here.

## Project

Public marketing site for NobleBid. Next.js 16 App Router, Server Components by default, no auth, no client data layer. The logged-in app is `../bids-app`; the API is `../bids-api`.

## Branches

- `main`: the Amplify production branch, deployed to `https://noblebids.shubsale.in` (Amplify app `bids-website`, id `d5qzi1mgsn3gy`)
- `dev`: integration branch; not connected in Amplify, so it has no deployment

Pull requests target `dev`; a release PR goes from `dev` to `main`. CI runs on both.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check` | lint + typecheck (the gate) |

## Deployment

AWS Amplify (WEB_COMPUTE) from `amplify.yml`. Details in `readme/DEPLOYMENT.md`.
