# Vikas Kumar — Portfolio

Source for my personal portfolio site, published on GitHub Pages.

**Live site:** https://vikas-automates.github.io/Vikas-Ineractive-portfolio/

## Stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript, Tailwind CSS 3 |
| Motion and charts | Framer Motion, Recharts (lazy-loaded) |
| Build | Vite 6 |
| Tests | Playwright (desktop and mobile Chromium) with axe-core accessibility checks |
| Hosting | GitHub Pages via GitHub Actions |

Content (experience, skills, certifications, achievements) lives in [`data.ts`](./data.ts), so most updates are a one-file change.

## Run locally

Requires Node 22 or later.

```bash
npm ci
npm run dev          # http://localhost:3000
```

## Quality gates

Every pull request runs [`ci.yml`](./.github/workflows/ci.yml):

1. `npm audit --audit-level=high` fails on known high or critical vulnerabilities.
2. `npm run typecheck` runs the TypeScript compiler with no emit.
3. `npm run build` builds the production bundle.
4. `npm run check:bundle` scans the built files for anything that looks like an API key or token. A static site has no server, so anything in `dist/` is public.
5. `npm run test:e2e` runs Playwright against the production build. It covers page load with no console errors or CSP violations, navigation, the skip link, outbound links, horizontal overflow on mobile, and WCAG 2.1 AA checks with axe-core.

Run the same checks locally:

```bash
npx playwright install chromium
npm run typecheck && npm run build && npm run check:bundle && npm run test:e2e
```

Dependabot opens weekly PRs for npm packages and GitHub Actions.

## Deployment

Pushing to `main` runs [`static.yml`](./.github/workflows/static.yml), which builds, re-runs the secret scan and deploys `dist/` to GitHub Pages. Only the deploy job has Pages write permissions.

## Security notes

- No API keys or secrets belong in this repo or in the client bundle. If a feature ever needs an AI model or another paid API, the call has to go through a server-side function that holds the key, never through the browser.
- The production build adds a Content-Security-Policy meta tag: scripts from this site only, no plugins, no form submissions, fonts from Google Fonts only. GitHub Pages can't send HTTP security headers, so this is the strongest option available on this host.
- Personal contact details are limited to email and LinkedIn. The phone number is deliberately left out of the bundle.
