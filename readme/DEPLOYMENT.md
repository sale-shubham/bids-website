# Deployment (AWS Amplify)

The site is deployed with AWS Amplify Hosting as a **WEB_COMPUTE** (Next.js SSR) app, built from `amplify.yml`.

## Amplify app setup

1. In the Amplify console, create a new app from GitHub and pick the repository `sale-shubham/bids-website`.
2. Connect branches `main` and `dev`. Platform: **WEB_COMPUTE** (Next.js SSR), not static hosting.
3. Build settings come from `amplify.yml` in the repo: Node 24, `npm ci`, `npm run build`, artifacts from `.next`, with `.next/cache` and `.npm` cached.
4. Set the environment variables per branch (below) before the first build. They are `NEXT_PUBLIC_*`, so they are inlined during the build; changing one needs a redeploy.

## Branches and domains

| Branch | URL | Notes |
|---|---|---|
| `main` | `https://noblebids.shubsale.in` | Custom domain attached in Amplify (Domain management). DNS is in Route 53; Amplify creates the records when the hosted zone is in the same account |
| `dev` | the Amplify default URL (`https://dev.<app-id>.amplifyapp.com`) | Integration environment; no custom domain |

To attach the custom domain: Amplify, Domain management, add `shubsale.in`, map the subdomain `noblebids` to branch `main`, and let Amplify validate and issue the certificate through Route 53.

## Environment variables per branch

| Variable | `main` | `dev` |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://noblebids.shubsale.in` | the Amplify default URL of the `dev` branch |
| `NEXT_PUBLIC_APP_URL` | `https://bidsapp.shubsale.in` | the dev deployment of bids-app |
| `NEXT_PUBLIC_API_URL` | `https://bidsapi.shubsale.in` | the dev deployment of bids-api |

`NEXT_PUBLIC_SITE_URL` backs every canonical URL, `robots.txt` and `sitemap.xml`. A wrong value is invisible in the UI, so check it after each new branch is connected.

## CORS

The contact form calls `POST {API}/contact` straight from the browser. bids-api must list each site origin (production, the dev Amplify URL and `http://localhost:3000`) in its allowed CORS origins. No cookies are sent.

## CI

`.github/workflows/dev_build.yml` runs on every pull request into `dev` or `main`: `npm ci`, `npm run lint`, `npm run typecheck`, then `npm run build` with placeholder public env vars (the build needs no backend, because every server fetch fails soft).

Locally, `.husky/pre-commit` checks that `package-lock.json` is in sync, then runs lint and typecheck.

## Release flow

Feature branch, then pull request into `dev` (Amplify deploys the dev URL), then a release pull request from `dev` into `main` (Amplify deploys production).
