# Project instructions

## Purpose and stack

This is a static, multilingual portfolio for the KBTU TSIS #01 assignment. It uses React 18, TypeScript and Vite. Its production output must work when the contents of `dist/` are uploaded to a static host such as InfinityFree.

## Architecture

- `src/App.tsx` owns the single-page layout, navigation and language state.
- `src/i18n/index.ts` is the centralized source of all interface copy and language tags.
- `src/content.ts` contains confirmed profile facts and public repository identifiers.
- `src/styles.css` contains responsive and accessible presentation rules.
- `src/App.test.tsx` covers language switching, navigation, content and privacy expectations.
- `docs/` holds assignment requirements, design sources and delivery guidance.

## Conventions

- Use semantic HTML, typed React components and named translation entries.
- Keep all user-facing strings translated into Kazakh, Russian and English.
- Preserve truthful, neutral descriptions. Do not invent education, grades, dates, interests, skills or work history.
- Keep responsive styles mobile-first where practical; respect `prefers-reduced-motion`.
- Use external links with safe rel attributes and do not add tracking.
- Add dependencies only when needed and document their purpose in README.

## Allowed and prohibited changes

- Keep the website in the repository root; do not add a nested project directory.
- Preserve Git configuration and history. Do not force-push or publish/deploy without the user's participation.
- Never add credentials, secrets, private contact details, fabricated facts or fake test/review/deployment results.
- Do not add a contact form that implies delivery without a backend.
- Update translations, tests and documentation when behavior or content changes.

## Commands

- `npm run dev` — local development server
- `npm run test` — Vitest tests
- `npm run typecheck` — TypeScript project check
- `npm run lint` — ESLint
- `npm run build` — typecheck and production build
- `npm run preview` — serve the production build locally

## Acceptance checks

The portfolio must present the confirmed identity, link only to known public repositories, support KZ/RU/EN with persistence, render all principal sections, remain usable on phone and desktop, avoid horizontally overflowing content, and build as a static site. Accessibility includes a skip link, semantic headings, keyboard focus, reduced-motion support and descriptive control labels. Record test outcomes as pending until commands have actually run.

## Security and privacy

No secrets, tracking, API calls, form submission or server-side dependency belong in this project. Keep `localStorage` limited to the non-sensitive language preference. Verify external links and public content before adding them.
