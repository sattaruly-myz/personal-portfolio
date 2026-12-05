# Project instructions

## Purpose and stack

This is a static, multilingual portfolio for the KBTU TSIS #01 assignment. It uses React 18, TypeScript and Vite. Keep the existing GitHub Pages project deployment working and provide a separate root-based static build for InfinityFree.

## Architecture

- `src/App.tsx` owns the single-page layout, anchor navigation and language state.
- `src/i18n/index.ts` is the centralized source of all interface copy and language tags.
- `src/content.ts` contains owner-confirmed profile facts, education IDs and public repository metadata.
- `src/styles.css` contains responsive and accessible presentation rules.
- `src/App.test.tsx` covers language switching, navigation, content and privacy expectations.
- `docs/` holds requirements/traceability, content inventory, privacy/ethics, design sources, tests, AI workflow and delivery guidance.

## Conventions

- Use semantic HTML, typed React components and named translation entries; every user-facing string belongs in all three dictionaries.
- Keep all user-facing strings translated into Kazakh, Russian and English.
- Preserve truthful, neutral descriptions. Do not invent education, grades, dates, interests, skills or work history.
- Keep responsive styles mobile-first where practical; preserve visible `:focus-visible` states and respect `prefers-reduced-motion`.
- Use external links with safe rel attributes and do not add tracking.
- Add dependencies only when needed and document their purpose in README.

## Allowed and prohibited changes

- Keep the website in the repository root; do not add a nested project directory.
- Preserve Git configuration and existing history. Do not amend, rewrite, force-push, or publish without explicit user approval.
- Never add credentials, secrets, private contact details, fabricated facts or fake test/review/deployment results.
- Do not add a contact form that implies delivery without a backend.
- Update translations, tests and documentation when behavior or content changes.

## Commands

- `npm run dev` — local development server
- `npm run test` — Vitest tests
- `npm run typecheck` — TypeScript project check
- `npm run lint` — ESLint
- `npm run build` — typecheck and production build
- `npm run build:infinityfree` — typecheck and root-base production build for the domain document root
- `npm run preview` — serve the production build locally

## Acceptance checks

The portfolio must present the confirmed identity, link only to checked public repositories, support KZ/RU/EN with persistence and hash preservation, render all required sections, and build for both deployment bases. Accessibility includes a skip link, semantic landmarks/headings, keyboard focus, reduced-motion support and descriptive controls. Record automated and manual outcomes separately and only after they run.

## Security and privacy

No secrets, tracking, API calls, form submission or server-side dependency belong in this project. Keep `localStorage` limited to the non-sensitive language preference. Verify repository facts and public content before adding them; permission to publish is not a substitute for the missing fact.
