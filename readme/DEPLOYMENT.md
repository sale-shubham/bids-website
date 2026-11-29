# Deployment (AWS Amplify)

The site is deployed with AWS Amplify Hosting as a **WEB_COMPUTE** (Next.js SSR) app, built from `amplify.yml`. The Amplify app is `bids-website` (id `d5qzi1mgsn3gy`, region ap-south-1).

## Amplify app setup

1. In the Amplify console, create a new app from GitHub and pick the repository `sale-shubham/bids-website`.
2. Connect branch `main` (the production branch). `dev` is not connected. Platform: **WEB_COMPUTE** (Next.js SSR), not static hosting.
3. Build settings come from `amplify.yml` in the repo: Node 24, `npm ci`, `npm run build`, artifacts from `.next`, with `.next/cache` and `.npm` cached.
4. Set the environment variables per branch (below) before the first build. They are `NEXT_PUBLIC_*`, so they are inlined during the build; changing one needs a redeploy.

## Branches and domains

| Branch | URL | Notes |
|---|---|---|
| `main` | `https://noblebids.shubsale.in` | Production branch. Custom domain attached in Amplify (domain association `shubsale.in`, prefix `noblebids`). DNS is in Route 53 (hosted zone `shubsale.in`, which also hosts unrelated sites) |
| `dev` | none | Not connected in Amplify; no deployment |

Related live hosts: the app is `https://bidsapp.shubsale.in` (Amplify app `bids-app`, production branch `dev`) and the API is `https://bidsapi.shubsale.in` (Serverless stage `dev`). Each Amplify app has its own `shubsale.in` domain association with its own prefix.

To attach the custom domain: Amplify, Domain management, add `shubsale.in`, map the subdomain `noblebids` to branch `main`, and let Amplify validate and issue the certificate through Route 53.

## Environment variables per branch

| Variable | `main` (live) |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://noblebids.shubsale.in` |
| `NEXT_PUBLIC_APP_URL` | `https://bidsapp.shubsale.in` |
| `NEXT_PUBLIC_API_URL` | `https://bidsapi.shubsale.in` |

`NEXT_PUBLIC_SITE_URL` backs every canonical URL, `robots.txt` and `sitemap.xml`. A wrong value is invisible in the UI, so check it after each new branch is connected.

## CORS

The contact form calls `POST {API}/contact` straight from the browser. bids-api must list each site origin (`https://noblebids.shubsale.in` and `http://localhost:3000`) in the API's API Gateway CORS list (`provider.httpApi.cors.allowedOrigins` in bids-api `serverless.yml`) and in its `CORS_ORIGINS` (used by Express for local dev). No cookies are sent.

Done 2026-11-15: the API's `CORS_ORIGINS` (and, since the API Gateway CORS change, `allowedOrigins`) is `https://bidsapp.shubsale.in,https://noblebids.shubsale.in`, so the contact form passes CORS. The API's `WEBSITE_URL` is also set to `https://noblebids.shubsale.in` (email support links use it from the first API deploy that includes that code).

## CI

`.github/workflows/dev_build.yml` runs on every pull request into `dev` or `main`: `npm ci`, `npm run lint`, `npm run typecheck`, then `npm run build` with placeholder public env vars (the build needs no backend, because every server fetch fails soft).

Locally, `.husky/pre-commit` checks that `package-lock.json` is in sync, then runs lint and typecheck.

## Release flow

Feature branch, then pull request into `dev` (CI only; `dev` is not deployed), then a release pull request from `dev` into `main` (Amplify deploys production).
