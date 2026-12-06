# TSIS #01 Requirements and Traceability

## Scope and audience

This project is an original, single-page portfolio for Myrzabek Satybaldinov, a second-year student at KBTU in VT&PO. Its audience is university reviewers, peers and people who want to inspect the owner's public learning work. It is a static client-side website built from the existing React 18, TypeScript and Vite repository. GitHub Pages is the source repository preview; the assignment's intended final host is InfinityFree with a free subdomain.

The owner provided biographical facts, the school and KBTU program timeline, three non-grade milestones, two portraits and public email/Telegram details in the final brief dated 2026-12-06. Project summaries use the owner's descriptions and public repository information checked during the earlier implementation. No GPA, school competition win, course completion, degree award, private academic document or unsupported project completion is claimed. The separate profile Markdown mentioned in the brief was not attached.

## Functional requirements

| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR-01 | Present the owner's confirmed name, student status, KBTU and Computer Systems and Software direction. | The hero identifies Myrzabek Satybaldinov as a second-year student in CSS / VT&PO and avoids senior-level claims. |
| FR-02 | Provide About, Education, Skills, Projects, Learning, Achievements, Interests, Goals and Contact sections. | Each section has an anchor ID, translated label and correctly nested heading. |
| FR-03 | Show the confirmed school-to-university timeline. | Gymnasium No. 36 (grades 1–10), Dostyq School (grade 11), KBTU MCM (first year, 2025–2026), then KBTU CSS / VT&PO (second year, 2026–present), in that order. |
| FR-04 | Present real projects and coursework with truthful status. | Repository cards link to the personal portfolio and public coursework/learning repositories; the Desmos project is described without a fabricated link or preview. Coursework is not described as a finished product. |
| FR-05 | Organize practiced tools, current study, future interests and portfolio implementation technologies. | Categories distinguish owner-reported use from learning interests; React/TypeScript/Vite appear only as tools used to build this site. |
| FR-06 | Support Kazakh, Russian and English throughout the interface. | Selecting KZ/RU/EN updates all copy, labels, document language, title and description. |
| FR-07 | Retain the current section when changing language. | The hash fragment remains unchanged when a language button is activated. |
| FR-08 | Remember the chosen language when browser storage is available. | The `portfolio-language` preference is read and written in localStorage; storage failures fall back to in-memory state. |
| FR-09 | Provide working navigation and public contact links. | Desktop anchors, mobile menu, skip link, mailto email, Telegram and GitHub links work; there is no pretend contact form. |
| FR-10 | Produce host-specific static builds. | Default `npm run build` uses `/personal-portfolio/` for GitHub Pages; `npm run build:infinityfree` uses `/` for upload at a domain root. Both output `dist/`. |
| FR-11 | Provide meaningful HTML and social metadata with character encoding. | The initial page has UTF-8, title, description, favicon and Open Graph/Twitter metadata; language changes update `lang`, title, description and social locale. |

## Non-functional requirements

| ID | Requirement | Acceptance criterion |
|---|---|---|
| NFR-01 | Responsive layout | CSS supports desktop, tablet and narrow screens without a fixed-width page layout. Visually checked at 1036×740, 768×900 and a 325px phone viewport. |
| NFR-02 | Accessibility | Semantic landmarks, one page-level h1, skip navigation, labeled controls, keyboard operation, visible focus and reduced-motion support. |
| NFR-03 | Privacy | Only the email and Telegram handle explicitly supplied for public contact are shown; no phone, address, grades, student ID, credentials, tracking, API or server-side data collection. |
| NFR-04 | Truthfulness | Do not infer employment, awards, certificates, dates, proficiency or project completion. Unknown public content remains omitted until confirmed. |
| NFR-05 | Language quality | Three complete typed dictionaries, UTF-8 Kazakh and Cyrillic, natural human-reviewable translations and language-specific document metadata. |
| NFR-06 | Maintainability | Keep presentation, typed public content and translations separate; use existing React/TypeScript/Vite stack and avoid new runtime dependencies. |
| NFR-07 | Static hosting and performance | No runtime server is required. Generated files and bundled icons load locally; no external font or tracking request. |
| NFR-08 | Browser compatibility | Use standard HTML/CSS/JavaScript APIs supported by current Chromium, Firefox and Safari; final browser/device checks remain manual. |
| NFR-09 | Security and graceful failure | No secrets; external new-tab links use `rel="noreferrer"`; unavailable localStorage does not prevent rendering. |

## User stories and acceptance scenarios

| ID | User story | Given / When / Then acceptance criteria | Linked requirements |
|---|---|---|---|
| US-01 | As a visitor, I want to understand who the owner is and what he is learning. | **Given** the home section is loaded, **when** I read its heading and intro, **then** I can identify the confirmed name, KBTU student status and current direction. | FR-01, FR-02, NFR-04 |
| US-02 | As an education reviewer, I want a factual chronology. | **Given** the Education section, **when** I inspect the timeline, **then** the two schools and two KBTU programs appear chronologically with only the supplied years and grade ranges. | FR-03, NFR-04 |
| US-03 | As a visitor who reads Kazakh, Russian or English, I want the complete interface in that language. | **Given** any section is visible, **when** I choose KZ, RU or EN, **then** navigation, section copy, control labels and document metadata update in the chosen language. | FR-06, FR-11, NFR-05 |
| US-04 | As a returning visitor, I want my language choice remembered. | **Given** browser storage is available, **when** I choose a language and reload, **then** the same language is restored and the root `lang` attribute matches. | FR-08 |
| US-05 | As a visitor, I want to inspect real examples of learning work. | **Given** the Projects or Learning section, **when** I open a card, **then** it links to the corresponding public repository and accurately identifies ongoing work or coursework. | FR-04, FR-05, NFR-04 |
| US-06 | As a phone user, I want navigation that fits a narrow screen. | **Given** a narrow viewport, **when** I open the menu and select a section, **then** the menu opens accessibly, reaches the target and closes. | FR-09, NFR-01, NFR-02 |
| US-07 | As a keyboard user, I want to reach page content without traversing every navigation link. | **Given** the page is loaded, **when** I tab to the skip link and activate it, **then** the main content is the destination and focus indicators remain visible. | FR-09, NFR-02 |
| US-08 | As the owner, I want a static build suitable for the two intended hosts. | **Given** dependencies are installed from the lockfile, **when** I run the Pages or InfinityFree build command, **then** `dist/` contains an index and assets addressed for the selected host root. | FR-10, NFR-06, NFR-07 |

## Prioritized backlog and iterations

| Iteration | Priority | Work item | Completion signal | Status at this revision |
|---|---|---|---|---|
| 1 — Identity and content | Must | Confirm owner identity, biography and education; inspect public repositories; add translated content model. | Every public statement maps to owner confirmation or a checked public repository. | Updated with the final brief; exact completed-subject names remain omitted. |
| 1 — Identity and content | Must | Build semantic portfolio sections and responsive visual system. | Sections exist with mobile breakpoints, focus treatment and reduced-motion support. | Implemented; desktop/tablet/phone visual checks passed. |
| 2 — Interaction and languages | Must | Implement KZ/RU/EN controls, persistence, metadata and mobile navigation. | Automated interaction and dictionary tests pass. | Updated automated suite passed 23 tests (2026-12-06). |
| 2 — Interaction and languages | Must | Preserve Pages base and add InfinityFree root build and upload instructions. | Both host-specific builds pass; Pages workflow remains intact. | Pages and root builds passed; workflow unchanged. |
| 3 — Quality evidence and release | Must | Trace acceptance criteria to automated and manual checks; security/privacy review. | Evidence distinguishes passed automation from pending owner/manual tasks. | Automated tests and responsive viewport checks pass; cross-browser, human review and live release checks remain pending. |
| 3 — Quality evidence and release | Must | Deploy to the required InfinityFree free subdomain and record launch evidence. | Public HTTPS URL loads all languages/assets and has owner-recorded release metadata. | Not started; requires owner's hosting account and manual upload. |
| 3 — Quality evidence and release | Should | Complete the six-interaction AI evidence package and personal reflection. | Exact real prompt/response records and owner-written 400–600 word reflection are present. | AI evidence and owner reflection incomplete. |

### Checkpoints

- C1: Requirements, scope, risks and content facts — recorded in this document and `docs/content-inventory.md`.
- C2: Sitemap, wireframes, architecture and design trade-offs — editable sources in `docs/design/` and `docs/design-decisions.md`.
- C3: First usable website output — existing repository history records the initial implementation as `a7c09c9`; this redesign is being recorded in new commits dated when created.
- C4: Translation, test and review — automated run results are in `docs/test-plan.md`; human translation review remains pending.
- C5: Public hosting and reflection — pending owner account, upload, URL verification and owner-authored reflection.

## Scope exclusions and risks

Out of scope: backend/API, contact form, user analytics, publishing grades or private contact details, unconfirmed employment/certificates, invented project claims, custom-domain purchases and automated hosting-account changes.

| Risk | Mitigation |
|---|---|
| Public biography contains unconfirmed detail | Use owner-provided facts only; retain questions in the private content TODO list until confirmed. |
| Repository work is mistaken for a completed product | Label ongoing repository and coursework; describe only observed public files. |
| Translation is formally complete but unnatural | Centralize all keys and request owner/human review before submission. |
| Hosting base path breaks assets | Keep Pages base and root-host build as separate explicit commands; inspect both output HTML files. |
| A Pages URL shows old content | Do not push; check the workflow and public URL only after the owner approves publication. |

## Requirements traceability

| Requirement | Automated check(s) | Result | Manual or release evidence still required |
|---|---|---|---|
| FR-01, FR-02 | T01, T02, T07, T08 | Pass | Owner content review |
| FR-03 | T03 | Pass | Human translation review remains pending |
| FR-04, FR-05 | T04, T05, T06 | Pass | Owner checks repository summaries |
| FR-06, FR-07, FR-08, FR-11 | T09–T15 | Pass | Human translation review |
| FR-09 | T02, T07, T16, T17, T21 | Pass | Cross-browser keyboard pass |
| FR-10 | Production build commands | Pages and root-base builds passed; output paths inspected | InfinityFree upload/public URL check pending |
| NFR-01, NFR-02 | T07, T08, T16, T18, T21 | Pass for semantics and CSS rules; viewport checks passed at 1273×720, 768×900 and 375×812 | Screen-reader and measured contrast checks pending |
| NFR-03, NFR-04, NFR-09 | T06, source review | Pass for checked content | Owner confirms public content; dependency audit pending |
| NFR-05 | T09–T15 | Pass for key parity, non-empty strings and script chars | Human language review pending |
| NFR-06, NFR-07 | T19, build | Pass for static output | InfinityFree upload and public URL test pending |
| NFR-08 | T18 | Responsive CSS source check only | Current Chrome/Firefox/Safari manual compatibility pass pending |

Automated test identifiers are listed with their exact test names in `docs/test-plan.md`.

### User-story acceptance traceability

| Story / scenario | Verification | Result |
|---|---|---|
| US-01: Identify owner, student status and direction. | T01, T02, T08 | Pass |
| US-02: Show both schools and the two KBTU programs in chronological order. | T03 | Pass |
| US-03: Change the full interface and metadata to the chosen language. | T09, T10, T13–T15; local mobile Kazakh check | Pass; human translation review remains pending |
| US-04: Restore language after reload/remount. | T11 | Pass |
| US-05: Inspect public, accurately labeled repositories. | T04, T05, T17 | Pass |
| US-06: Open mobile nav, navigate and close it. | T16; local phone/tablet browser check | Pass |
| US-07: Reach and activate skip link by keyboard. | T07, T21 | Pass |
| US-08: Build host-specific static output. | GitHub Pages build and InfinityFree root build | Pass; no hosting deployment is implied |
