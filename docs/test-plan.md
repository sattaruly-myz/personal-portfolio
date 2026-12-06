# Test plan and actual results

## Automated checks

Automated UI/content tests run with Vitest, jsdom and Testing Library in `src/App.test.tsx`. The suite has 23 test cases. On 2026-12-06, all 23 passed. The TypeScript project check, ESLint, GitHub Pages build and InfinityFree root-base build also passed on 2026-12-06.

The checks used the installed dependencies through npm scripts. `npm ci` was not rerun for this revision, and no vulnerability-audit result is claimed.

| ID | Automated check | Coverage | Result |
|---|---|---|---|
| T01 | Confirmed identity and student introduction | Hero name, year/direction context | Pass |
| T02 | Main navigation and section targets | Every primary nav anchor resolves to a section | Pass |
| T03 | Chronological education content | Two schools and two KBTU programs, school grades and supplied years | Pass |
| T04 | Real project cards | Six items; five repository links, coursework/in-progress status, and no invented Desmos link | Pass |
| T05 | Learning evidence | C++ and Python coursework links | Pass |
| T06 | Owner-provided public details and privacy | Correct email, Telegram and GitHub links; no grades, phone, address, student ID, mastery claim or fake form | Pass |
| T07 | Skip link and main landmark | Skip target resolves to `main` | Pass |
| T08 | Accessible headings and language controls | Single h1, named language group and primary nav | Pass |
| T09 | Kazakh language change | Kazakh copy and `lang="kk"` | Pass |
| T10 | Russian language change | Russian copy, translated contact action and `lang="ru"` | Pass |
| T11 | Preference persistence | localStorage value restored after remount | Pass |
| T12 | Section preservation | Existing URL hash remains after switching language | Pass |
| T13 | Translation structure and completeness | Same typed key shape and no blank dictionary strings across `en`, `ru`, `kk` | Pass |
| T14 | UTF-8 script characters | Kazakh-specific letters and Cyrillic are present | Pass |
| T15 | Translated metadata | Title and meta description change with language | Pass |
| T16 | Mobile menu interaction | Open state, navigation action, close state | Pass |
| T17 | External link safety | New-tab links include `rel="noreferrer"` | Pass |
| T18 | Responsive/accessibility CSS source | Mobile breakpoints, focus-visible and reduced-motion rule exist | Pass (static-source check) |
| T19 | HTML encoding and initial title | UTF-8 metadata and useful initial title | Pass |
| T20 | Storage exception handling | Rendering and in-memory language switch when storage throws | Pass |
| T21 | Keyboard navigation | First Tab reaches skip link; Enter activates its main-content anchor | Pass |
| T22 | Owner-provided portraits | Both local images render with descriptive alt text, declared dimensions and lazy loading for the below-fold image | Pass |
| T23 | Honest technology presentation | React/TypeScript/Vite appear in the separate Built With note, not the practiced-skills category | Pass |

Actual command results from the installed local project executables:

| Check | Result |
|---|---|
| `npm run test -- --reporter=dot` | 1 test file passed; 23 tests passed (2026-12-06) |
| `npm run typecheck` | Passed (2026-12-06) |
| `npm run lint` | Passed (2026-12-06) |
| `npm run build` | Passed; verified Pages base paths `/personal-portfolio/`, bundled CSS/JS, favicon and both photos (2026-12-06) |
| `npm run build:infinityfree` | Passed; verified root-base `/assets/` CSS/JS, favicon and both photos (2026-12-06) |
| `npm ci` / `npm audit` | Not run for this revision; no audit result claimed |

## Manual checks and release checks

These checks are separate from automated assertions. Only rows marked Pass are claimed complete; remaining rows need manual or owner action.

| Check | Procedure | Status |
|---|---|---|
| M01 Desktop layout | Inspect the hero, navigation, photo, caption and CTA at desktop width; check for horizontal overflow. | Pass; screenshot reviewed at 1036×740 on 2026-12-06 |
| M02 Tablet layout | Inspect at 768×900; verify the navigation collapse, side-by-side hero and overflow. | Pass; screenshot reviewed locally; document width 755px at 768px (2026-12-06) |
| M03 Mobile layout | Inspect a narrow phone viewport; verify the full name, photo, CTA and horizontal overflow. | Pass; screenshot reviewed at 325px viewport; document width 320px (2026-12-06) |
| M04 Keyboard operation | Use Tab/Shift+Tab/Enter through skip link, nav, language buttons and external links. | Pending manual pass |
| M05 Screen-reader/contrast | Check landmark/heading order and visible focus/contrast with assistive tools. | Pending manual pass |
| M06 Browser matrix | Check current Chrome, Firefox and Safari (or WebKit equivalent) on desktop/mobile. | Pending; no cross-browser run claimed |
| M07 Human translation review | Have fluent Kazakh and Russian readers review all sections and labels. | Pending; owner/reviewer needed |
| M08 Deployed site | After InfinityFree upload, check HTTPS, assets, all three languages, hash navigation, refresh and mobile layout. | Pending; no InfinityFree URL supplied and no deployment claimed |
| M09 Existing Pages | The existing Pages URL returned HTTP 200 during read-only inspection on 2026-12-05 but displayed the old “Sattar Uly — Portfolio” page. The new redesign has not been pushed/deployed. | Old version observed; new release pending owner approval |
| M10 Second-person usability test | Ask one other person to complete a short navigation/language task and record anonymized observations. | Owner task; no second tester evidence fabricated |

Additional responsive measurements: at 768px viewport width, document `scrollWidth` was 755px; at the inspected narrow viewport of 325px, document `scrollWidth` was 320px. Both fit without horizontal overflow.

## Defect process

Initial assertions that assumed line-break normalization and unique text matching failed. They were corrected to assert rendered content without relying on newline normalization or unique heading phrases. A Russian label matcher was also adjusted to allow the same translated label in navigation and the section marker. These were test assertion defects, not observed application defects. The 23-case final suite passed after corrections.
