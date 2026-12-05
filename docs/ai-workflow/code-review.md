# Source-level AI review findings

Review scope: requirements, truthfulness, privacy/security, accessibility, maintainability, localization and the deployment split. This review was performed in the current Codex implementation session; it is not an independent human review or a second model's opinion.

| ID | Severity | Area | Finding / recommendation | Decision | Evidence / verification |
|---|---|---|---|---|---|
| R-01 | Medium | Remote assets | A remote font import adds a third-party request and makes typography depend on that origin. Keep system font stacks and local SVG icons. | Accepted | No CSS `@import` or remote font URL remains; current page bundles its styles and icons. |
| R-02 | Medium | Browser storage | localStorage access can throw in restricted/privacy contexts. Guard reads/writes and keep language state in memory if it fails. | Accepted | `try/catch` guards both access paths; T20 passes. |
| R-03 | Medium | Translations | A missing key would cause mixed-language UI. Keep dictionaries typed to a shared shape and test key parity/non-empty strings. | Accepted | `satisfies Record<Language, Translation>`; translation completeness test T13 passes. |
| R-04 | Low | Mobile menu accessibility | `aria-controls` pointed to a navigation element that was removed from the DOM while closed. Keep the controlled element mounted with `hidden`, explicitly hide it in CSS, and update `aria-expanded`. | Corrected | `nav#mobile-navigation` remains in the DOM; CSS `[hidden]` rule; T16 and local menu interaction pass. |
| R-05 | Low | Motion preferences | Decorative motion must not override a visitor's reduced-motion preference. | Accepted | Current UI uses restrained transitions and includes `prefers-reduced-motion: reduce`; T18 passes. |
| R-06 | Medium | Skills truthfulness | Numeric proficiency meters or labels such as “advanced” would make unsupported claims. | Rejected | The user explicitly prohibited fake stats and mastery claims; skill groups are described as study areas. T06 verifies no proficiency claim in rendered copy. |
| R-07 | Medium | Project descriptions | Repository cards need meaningful descriptions, but only if they can be checked against source evidence. | Accepted after repository review | Four public repository readmes/file trees were checked; copy describes coursework or in-progress work and avoids claiming finished products. T04/T05 pass. |

The review yielded multiple accepted recommendations, one corrected accessibility implementation and one rejected idea with the reason and source evidence recorded. Automated test evidence is in [`../test-plan.md`](../test-plan.md); public repository source is linked from [`../content-inventory.md`](../content-inventory.md).
