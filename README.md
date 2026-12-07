# MAHEEM — Personal Portfolio

A responsive personal portfolio for Maruf Allam Mahim, built with React 19, Vite and Meta's Astryx design system.

## Stack

- React 19 + Vite
- [Meta Astryx](https://github.com/meta/astryx) accessible components and theme provider
- StyleX runtime dependency required by Astryx
- Custom CSS tokens for the burgundy / purple editorial identity
- Playwright desktop and mobile browser tests
- GitHub Actions quality checks

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run astryx -- init
```

## Deployment

Vite builds the static website into `dist/`. A GitHub Actions deployment workflow publishes that artifact when changes reach `main`. Before merging, set **Settings → Pages → Build and deployment → Source → GitHub Actions**. This migration branch does not change repository settings or production deployment, so the existing live site remains untouched until that setting is switched and the change is merged. The legacy CSS and JavaScript files remain in the repository for reference and rollback.

## Content

All seven existing project entries, skills, learning journey, reading/writing section, contact email and social links are retained. Project status labels distinguish published repositories, private work, hardware-dependent projects and early concepts.

## Astryx

Astryx is Meta's open-source design system, currently in beta. It requires React 19+ and provides accessible React components, theming and tokens. This portfolio uses the published Astryx packages directly; it is not an official Meta product.
