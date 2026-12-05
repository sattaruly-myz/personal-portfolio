# Requirements traceability matrix

| Requirement | Acceptance criteria | Test ID(s) | Result |
|---|---|---|---|
| FR-01 Introduction | Hero introduces Sattar and KBTU context | T01 | Implemented; not executed |
| FR-02 Main content | About, Learning, Projects, Interests, Goals, Contact render | T02, T08 | Implemented; not executed |
| FR-03 GitHub projects | Four known names link to owner repositories, with neutral descriptions | T08, T09 | Implemented; not executed |
| FR-04 Three languages | KZ/RU/EN controls replace content | T03, T04, T05 | Implemented; not executed |
| FR-05 Persistence and document language | Selection stored and `lang` updated | T06, T07 | Implemented; not executed |
| FR-06 Mobile nav | Menu opens and closes after selection | T10, T11 | Implemented; not executed |
| FR-07 Contact | Public GitHub profile is the contact action | T15 | Implemented; not executed |
| FR-08 Static output | Vite configured with relative paths | Build command | Configured; build not executed |
| QR-01 Responsive | Layout breakpoints include mobile 360px, tablet and desktop | Manual viewport pass | Not performed |
| QR-02 Accessibility | Skip link, pressed state, named controls, reduced motion | T12, T16 | Implemented; not executed |
| QR-03 Truthful content | No unconfirmed personal placeholders or skill claims | T13, T14 | Implemented; not executed |
| QR-04 Privacy | No form, tracking or secrets | T13 | Implemented; not executed |
| QR-05 Maintainability | Central content/translations | Review | Implemented; not executed |

## Test identifiers

T01–T16 correspond, in order, to the test cases in `src/App.test.tsx`.
