# personal-portfolio
Personal portfolio website - KBTU Software Engineering TSIS #01

## Overview

A lightweight, responsive, multilingual personal portfolio for Sattar Uly. Personal details are kept in one content module, incomplete biographical details are omitted, and the public project cards link to known GitHub repository names without guessing at their contents.

## Features

- Kazakh, Russian and English single-page experience with persistent language selection.
- About, learning, projects, interests, goals and contact sections.
- Responsive mobile navigation, keyboard skip link, visible focus and reduced-motion support.
- Static production build with relative asset paths for shared hosting.
- No contact form, tracking, API keys or server-side requirements.

## Stack

React 18, TypeScript, Vite, Lucide React, Vitest and Testing Library. Lucide provides small, accessible interface icons; the rest of the application uses browser-native APIs and CSS.

## Setup and commands

Install Node.js 20 or later and npm, then run from this repository root:

```sh
npm install
npm run dev
npm run test
npm run typecheck
npm run lint
npm run build
npm run preview
```

`npm run dev` starts the local development server. `npm run build` writes the static site to `dist/`. See [docs/deployment/infinityfree-guide.md](docs/deployment/infinityfree-guide.md) to upload the contents of `dist/` to InfinityFree `public_html`.

## GitHub Pages deployment

The `.github/workflows/deploy.yml` workflow builds the site with `npm ci` and `npm run build`, then deploys `dist/` to GitHub Pages when changes are pushed to `main`. In repository settings, select **Settings → Pages → Build and deployment → Source → GitHub Actions**. See [docs/deployment/github-pages-guide.md](docs/deployment/github-pages-guide.md) for the full steps. The expected project site URL is `https://sattaruly-myz.github.io/personal-portfolio/` after a successful Actions deployment.

## Project structure

```text
src/           React application, content, translations, styles and tests
docs/          Requirements, design, quality, deployment and AI workflow
public/        Static public assets (currently none required)
index.html     Vite HTML entry point
vite.config.ts Vite and Vitest configuration
```

## Personalizing content

Edit `src/content.ts` to change the name, confirmed institution, GitHub handle and repository list. Edit `src/i18n/index.ts` to update all three language variants together. Only add personal facts after confirming them. Repository descriptions intentionally stay neutral until each repository is checked directly.

## Verification status

The implementation includes 16 automated test cases and scripts for testing, typechecking, linting and building. At the time this README was written, `node` was available but `npm` was absent in the coding environment, so those commands had not yet been executed. See [docs/quality/test-plan.md](docs/quality/test-plan.md) and [docs/quality/traceability-matrix.md](docs/quality/traceability-matrix.md) for actual status.
