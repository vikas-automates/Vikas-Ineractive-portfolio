# Vikas Kumar — Interactive Portfolio

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-brightgreen?style=for-the-badge)](https://vikas-ineractive-portfolio.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/vikas-automates)
[![Email](https://img.shields.io/badge/Email-Contact-red?style=for-the-badge&logo=gmail)](mailto:vkvikaskumar447@gmail.com)

A single-page interactive portfolio for **Vikas Kumar**, Senior QA Automation Analyst | DevOps & CI/CD Specialist. Built as a "cyberdeck"-themed resume experience — animated sections, a skill radar chart, and a walkthrough of an AI-agent-orchestrated QA/SDLC workflow.

## Sections

- **Hero** — role summary and quick links (LinkedIn, resume, contact)
- **Expertise & Highlights** — bento-grid summary of core strengths
- **Automation Showcase** — a live representation of a Playwright/POM-based test automation framework
- **AI-Native Delivery** — the agent-orchestrated SDLC workflow (story breakdown → dev → test) currently being piloted
- **Certifications & Achievements**
- **Professional Journey** — full experience timeline

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Framer Motion** for scroll/entrance animations
- **Recharts** for the skill radar chart

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to ./dist
npm run preview   # preview the production build
```

## Deployment

The site auto-deploys from `main`:
- **GitHub Actions** (`.github/workflows/static.yml`) builds and publishes to **GitHub Pages** on every push to `main`.
- The production build is also deployed to **Vercel**.

## Content

All resume/profile content lives in [`data.ts`](./data.ts) as a single typed source of truth (`ResumeData`), consumed by the components in [`components/`](./components).
