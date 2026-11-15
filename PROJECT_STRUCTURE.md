# Project structure — bids-website

Audited against the live tree. Keep this file in step with reality.

```
bids-website/
├── CLAUDE.md                       # Hub: hard rules, README registry, sync rules
├── AGENTS.md                       # Agent registry
├── PROJECT_STRUCTURE.md            # This file
├── README.md                       # Human-facing overview
├── .claude/RULES.md                # Standing instructions
├── .claudeignore                   # Mirrors .gitignore (plus the lockfile)
├── .gitignore
├── .nvmrc                          # 24
├── .env.example                    # NEXT_PUBLIC_API_URL / APP_URL / SITE_URL
├── .husky/pre-commit               # lock check, lint, typecheck
├── .github/workflows/dev_build.yml # PRs to dev/main: lint, typecheck, build
├── amplify.yml                     # Amplify WEB_COMPUTE build spec
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json                   # strict, @/* -> ./src/*
├── package.json
├── readme/
│   ├── ARCHITECTURE.md
│   ├── SEO.md
│   └── DEPLOYMENT.md
├── public/                         # logo.png, favicon.ico, favicon-16/32, apple-touch-icon.png, og-image.png
└── src/
    ├── app/
    │   ├── layout.tsx              # Font, site metadata, JSON-LD, theme provider, navbar + footer
    │   ├── globals.css             # Design tokens (light + .dark), utilities, .rich-text
    │   ├── page.tsx                # Landing page
    │   ├── how-it-works/page.tsx
    │   ├── about/page.tsx
    │   ├── contact/page.tsx
    │   ├── pages/[slug]/page.tsx   # Legal pages from the API
    │   ├── sitemap.ts
    │   └── robots.ts
    ├── components/
    │   ├── ui/button.tsx           # Radix Slot + cva
    │   ├── common/                 # motion.tsx, theme-toggle.tsx, page-hero.tsx, cta-band.tsx
    │   ├── layout/                 # public-navbar.tsx (client), public-footer.tsx, brand-logo.tsx
    │   ├── home/auction-teasers.tsx
    │   └── contact/                # contact-form.tsx (client), contact-schema.ts (zod)
    ├── constants/                  # site.ts, urls.ts, legal.ts
    ├── lib/                        # api.server.ts, format.ts, seo.ts, utils.ts
    └── providers/theme-provider.tsx
```

## Package conventions

| Concern | Package |
|---|---|
| Framework | `next` 16, `react` / `react-dom` 19.3 |
| Styling | `tailwindcss` 4 + `@tailwindcss/postcss`, `clsx`, `tailwind-merge` |
| Primitives and variants | `@radix-ui/react-slot`, `class-variance-authority` |
| Icons | `lucide-react` |
| Theming | `next-themes` |
| Animation | `framer-motion` (scroll reveal only) |
| Validation | `zod` (contact form) |
| HTML sanitizing | `isomorphic-dompurify` (legal pages) |
| Tooling | `eslint` 9 + `eslint-config-next`, `typescript` 6, `husky` |

Node 24.x (`engines`, `.nvmrc`), npm.
