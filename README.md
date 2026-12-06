# Myrzabek Satybaldinov — Personal Portfolio

A React + TypeScript + Vite portfolio for the KBTU Software Engineering TSIS #01 assignment. It presents the owner's confirmed student background and public coursework in Kazakh, Russian and English.

## Features

- Single-page portfolio with About, Education, Skills, Projects, Learning, Achievements, Interests, Goals and Contact sections.
- Typed, centralized `kk` / `ru` / `en` dictionaries; language preference persists locally and updates document metadata.
- Confirmed education timeline and repository-backed learning evidence, with coursework and in-progress labels.
- Responsive section navigation, keyboard skip link, visible focus, reduced-motion handling and owner-approved email, Telegram and GitHub contact routes.
- Two owner-provided photographs with localized alt text, responsive sizing and no third-party image requests.
- Chronological education across Gymnasium No. 36, Dostyq School, KBTU MCM and KBTU CSS / VT&PO.
- Static builds for GitHub Pages and InfinityFree. There is no backend or contact form.

## Stack and local development

React 18, TypeScript, Vite, Lucide React, Vitest, jsdom and Testing Library. Node.js 20+ and npm are needed for the normal project commands. From the repository root:

```sh
npm ci
npm run dev
npm run test
npm run typecheck
npm run lint
npm run build
npm run preview
```

The lockfile is the dependency source of truth. The project does not require Node.js on its static web host.

## Build for each host

The default `npm run build` uses Vite base `/personal-portfolio/`, matching the existing GitHub Pages project URL and workflow. `npm run build:infinityfree` uses `/` for a site uploaded into the document root of its free subdomain. Both commands create `dist/`; upload the **contents** of the output folder, not the folder itself. See [the InfinityFree guide](docs/deployment/infinityfree-guide.md) and [the GitHub Pages guide](docs/deployment/github-pages-guide.md).

GitHub Pages is configured to use **Settings → Pages → Build and deployment → Source → GitHub Actions**. `.github/workflows/deploy.yml` runs `npm ci`, `npm run build`, uploads `dist/` and deploys it with the official Pages Actions. A successful local build does not prove a hosted deployment; verify the latest workflow run before calling Pages current.

## Project structure

```text
src/App.tsx                 Page sections, navigation and language state
src/content.ts              Confirmed profile facts and repository data
src/i18n/index.ts           Complete typed Kazakh/Russian/English copy
src/styles.css              Graphite/cyan responsive styles and accessibility states
src/App.test.tsx            Automated UI and content checks
docs/                       Requirements, privacy, design, testing, AI and deployment evidence
.github/workflows/          GitHub Pages build and deployment
```

## Content and privacy

`src/content.ts` contains factual identifiers, owner-provided public contact routes and repository metadata; `src/i18n/index.ts` contains all visible translated copy. The public page includes only facts and contact details supplied for this portfolio. It does not show GPA, grades, student ID, phone, home address, certificates, employment or completion claims for coursework. Three non-grade milestones are worded conservatively from the final owner-provided brief. Repository work is labeled as coursework or in progress; the Desmos portrait has no invented link or preview.

## Verification status

On 2026-12-06, all 23 automated tests passed; the TypeScript check, ESLint, GitHub Pages build and InfinityFree root-base build also passed. Desktop and tablet layouts were reviewed locally; a narrow phone viewport was also inspected after correcting its heading wrap. Cross-browser checks, human translation review and public-hosting checks remain pending. The builds use installed dependencies; `npm ci` was not rerun for this revision. See [the current test plan](docs/test-plan.md) for exact outcomes, gaps and release checks.

## Assignment documentation

- [Requirements, user stories and traceability](docs/requirements.md)
- [Content inventory](docs/content-inventory.md)
- [Privacy and ethics review](docs/privacy-and-ethics.md)
- [Design decisions](docs/design-decisions.md)
- [Test plan and results](docs/test-plan.md)
- [AI workflow evidence and limits](docs/ai-workflow.md)
- [Editable design diagrams](docs/design/)
- [Owner-written reflection template](docs/reflection-template.md)
