# Test plan and actual results

## Automated checks

Automated UI/content tests run with Vitest, jsdom and Testing Library in `src/App.test.tsx`. The suite has 21 test cases. On 2026-12-05, all 21 passed. TypeScript project check, ESLint, the default Vite/GitHub Pages production build and the InfinityFree root-base build also passed on 2026-12-05.

The environment did not expose an `npm` executable. The existing lockfile and `node_modules` were present, so the project executables were run directly (`node_modules/.bin/vitest.cmd`, `tsc.cmd`, `eslint.cmd`, `vite.cmd`). `npm ci` has not been run in this environment. No vulnerability-audit result is claimed.

| ID | Automated check | Coverage | Result |
|---|---|---|---|
| T01 | Confirmed identity and student introduction | Hero name, year/direction context | Pass |
| T02 | Main navigation and section targets | Every primary nav anchor resolves to a section | Pass |
| T03 | Chronological education content | Three institutions, school grades, KBTU direction | Pass |
| T04 | Repository-backed project cards | Four cards, verified link, coursework and ongoing status | Pass |
| T05 | Learning evidence | C++ and Python coursework links | Pass |
| T06 | No unsupported or sensitive public claims | No grades, contact details, email pattern, or mastery claim in rendered text; no fake form | Pass |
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

Actual command results from the installed local project executables:

| Check | Result |
|---|---|
| `vitest run --reporter=dot` | 1 test file passed; 21 tests passed (2026-12-05) |
| `tsc -b --pretty` | Passed (2026-12-05) |
| `eslint .` | Passed (2026-12-05) |
| `tsc -b && vite build` | Passed; GitHub Pages base output generated into ignored `dist/` (2026-12-05) |
| `tsc -b && vite build --base=/` | Passed; verified `dist/index.html` points to `/assets/` and contains bundled CSS/JS (2026-12-05) |
| `npm ci` / `npm audit` | Not run; `npm` is unavailable on PATH |

## Manual checks and release checks

These checks are separate from automated assertions. Only rows marked Pass are claimed complete; remaining rows need manual or owner action.

| Check | Procedure | Status |
|---|---|---|
| M01 Desktop layout | Inspect at the browser's 1273×720 viewport; verify hero, navigation, panel and CTA are visible with no visual horizontal overflow. | Pass; desktop screenshot reviewed locally on 2026-12-05 |
| M02 Tablet layout | Inspect at 768×900; verify navigation collapse and two-column project cards. | Pass; screenshot reviewed locally on 2026-12-05 |
| M03 Mobile layout | Inspect at 375×812; open/close menu, navigate to a section and check overflow. | Pass; menu and hash navigation verified; `scrollWidth` 360px at 375px viewport |
| M04 Keyboard operation | Use Tab/Shift+Tab/Enter through skip link, nav, language buttons and external links. | Pending manual pass |
| M05 Screen-reader/contrast | Check landmark/heading order and visible focus/contrast with assistive tools. | Pending manual pass |
| M06 Browser matrix | Check current Chrome, Firefox and Safari (or WebKit equivalent) on desktop/mobile. | Pending; no cross-browser run claimed |
| M07 Human translation review | Have fluent Kazakh and Russian readers review all sections and labels. | Pending; owner/reviewer needed |
| M08 Deployed site | After InfinityFree upload, check HTTPS, assets, all three languages, hash navigation, refresh and mobile layout. | Pending; no InfinityFree URL supplied and no deployment claimed |
| M09 Existing Pages | The existing Pages URL returned HTTP 200 during read-only inspection on 2026-12-05 but displayed the old “Sattar Uly — Portfolio” page. The new redesign has not been pushed/deployed. | Old version observed; new release pending owner approval |
| M10 Second-person usability test | Ask one other person to complete a short navigation/language task and record anonymized observations. | Owner task; no second tester evidence fabricated |

Additional responsive measurement: at 768px viewport width, document `scrollWidth` was 753px; at 375px viewport width it was 360px. The page fit both observed viewports without horizontal overflow.

## Defect process

Initial assertions that assumed line-break normalization and unique text matching failed. They were corrected to assert rendered content without relying on newline normalization or unique heading phrases. A Russian label matcher was also adjusted to allow the same translated label in navigation and the section marker. These were test assertion defects, not observed application defects. The 21-case final suite passed after corrections.
