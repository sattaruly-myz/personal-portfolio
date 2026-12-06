# Privacy and ethics review

## Public-content policy

Only owner-supplied biography, education, project and achievement facts and public repository information are shown. The owner explicitly supplied an email address and Telegram handle for public professional contact; GitHub is also linked. There is no contact form, analytics, tracking pixel, account, backend, API or embedded third-party content. Local storage holds only the selected language (`portfolio-language`), not an identity, message or credential. If browser storage is blocked, the page keeps the selection in memory for the current visit.

Phone, home address, student ID, grades/GPA, private academic documents, login details and access tokens are excluded. The owner supplied the education years and the three non-grade milestones now shown; the milestone wording avoids claiming an Olympiad win or course completion. The linked public email and Telegram handle are the only direct personal contact details shown.

## Risk assessment

| Risk | Likelihood | Impact | Mitigation in this project | Residual action |
|---|---|---|---|---|
| Oversharing personal details | Medium | High | Show only the email, Telegram handle and GitHub profile explicitly supplied for public contact; omit phone, address, ID and grades. | Owner reviews the public page and can remove a contact route later. |
| Copyright or permission issue | Low | Medium | Use only the two owner-provided photographs; project notes are short paraphrases with direct source links; Lucide icons are from the ISC-licensed package. | Owner confirms final image crop and public presentation before upload. |
| False claims in bio or project cards | Medium | High | Student/developing-engineer framing; user-provided achievements are cautiously phrased; statuses distinguish ongoing work and coursework; no unprovided graph link is invented. | Owner verifies factual wording and translations before public release. |
| AI-generated text bias or mistranslation | Medium | Medium | User-supplied facts take precedence; centralized dictionaries make differences reviewable; no demographic inference or performance claims. | A fluent Kazakh and Russian reviewer should read every page before submission/public launch. |
| Account or deployment credential exposure | Low | High | No secrets committed or required by this static app; Pages uses repository `GITHUB_TOKEN`; never place hosting credentials in files or public issue logs. | Owner follows provider account-security guidance and uploads only generated `dist/` content. |
| Third-party request exposes visitor activity | Low | Low | No remote fonts, analytics or embeds; application assets are bundled locally. Outbound navigation occurs only after a visitor selects a public GitHub link. | Re-evaluate if remote assets or analytics are added. |
| Hosting downtime or abuse-limit interruption | Medium | Medium | Static files avoid an application server and database; source and build remain reproducible in Git. | InfinityFree's free service has resource and usage limits and no SLA; retain a local copy and Git source. |
| Browser storage unavailable | Low | Low | Read/write operations are guarded; rendering falls back to English/in-memory preference. | Automated exception handling test and manual private-browsing check. |

## Ethical presentation rules

- Identify the owner as a student developing skills, not a senior or experienced employee.
- Never infer grades, competition wins, employment, internships or credentials; publish only the three owner-supplied milestones with their stated limits.
- Present learning repositories as coursework or ongoing preparation rather than finished commercial products.
- Keep full names of institutions recognizable and avoid inventing dates or official translations.
- Do not use fake statistics, progress bars, testimonials, client logos, employer claims or skill mastery labels.
- Do not publish a personal reflection on the owner's behalf. The assignment's reflection must be written and approved by the owner.

The checks above are source-level observations; they are not a penetration test or a third-party security audit. HTTPS and InfinityFree account settings cannot be verified until the owner creates the hosting account and provides the public URL for review.
