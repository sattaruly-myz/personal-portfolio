# Privacy and ethics review

## Public-content policy

Only owner-confirmed biography and education facts and directly checked public repository information are shown. Contact is limited to the owner's public GitHub profile. There is no contact form, analytics, tracking pixel, account, backend, API or embedded third-party content. Local storage holds only the selected language (`portfolio-language`), not an identity, message or credential. If browser storage is blocked, the page keeps the selection in memory for the current visit.

Private email, phone, address, student ID, grades/GPA, private academic documents, login details and access tokens are explicitly excluded. Education years and qualifications are omitted because they were not confirmed. The achievements panel states that no non-grade achievements are currently listed; it does not infer that the owner has none.

## Risk assessment

| Risk | Likelihood | Impact | Mitigation in this project | Residual action |
|---|---|---|---|---|
| Oversharing personal details | Medium | High | Publish only the small set of facts the owner approved; use public GitHub as the sole contact route; omit sensitive categories above. | Owner reviews the live page before upload and before later edits. |
| Copyright or permission issue | Low | Medium | No photos or copied portfolio assets; project notes are short paraphrases with direct source links; Lucide icons are from the ISC-licensed package. | Keep license attribution and re-check permissions if new media is added. |
| False claims in bio or project cards | Medium | High | Student/developing-engineer framing; repository descriptions tied to README/file-tree evidence; statuses distinguish ongoing work and coursework; grades removed. | Owner verifies every new fact, status and translated wording. |
| AI-generated text bias or mistranslation | Medium | Medium | User-supplied facts take precedence; centralized dictionaries make differences reviewable; no demographic inference or performance claims. | A fluent Kazakh and Russian reviewer should read every page before submission/public launch. |
| Account or deployment credential exposure | Low | High | No secrets committed or required by this static app; Pages uses repository `GITHUB_TOKEN`; never place hosting credentials in files or public issue logs. | Owner follows provider account-security guidance and uploads only generated `dist/` content. |
| Third-party request exposes visitor activity | Low | Low | No remote fonts, analytics or embeds; application assets are bundled locally. Outbound navigation occurs only after a visitor selects a public GitHub link. | Re-evaluate if remote assets or analytics are added. |
| Hosting downtime or abuse-limit interruption | Medium | Medium | Static files avoid an application server and database; source and build remain reproducible in Git. | InfinityFree's free service has resource and usage limits and no SLA; retain a local copy and Git source. |
| Browser storage unavailable | Low | Low | Read/write operations are guarded; rendering falls back to English/in-memory preference. | Automated exception handling test and manual private-browsing check. |

## Ethical presentation rules

- Identify the owner as a student developing skills, not a senior or experienced employee.
- Never infer or publish grades, educational outcomes, employment, internships, awards or credentials.
- Present learning repositories as coursework or ongoing preparation rather than finished commercial products.
- Keep full names of institutions recognizable and avoid inventing dates or official translations.
- Do not use fake statistics, progress bars, testimonials, client logos, employer claims or skill mastery labels.
- Do not publish a personal reflection on the owner's behalf. The assignment's reflection must be written and approved by the owner.

The checks above are source-level observations; they are not a penetration test or a third-party security audit. HTTPS and InfinityFree account settings cannot be verified until the owner creates the hosting account and provides the public URL for review.
