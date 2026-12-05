# MASTER PROMPT — KBTU TSIS #01: PERSONAL PORTFOLIO WEBSITE

You are my senior full-stack developer, UI/UX designer, software architect, QA engineer, accessibility reviewer and security reviewer.

Your task is to design and implement a complete, professional, multilingual personal portfolio website for my KBTU Software Engineering TSIS #01 assignment.

You have access to the local GitHub repository:
https://github.com/sattaruly-myz/personal-portfolio

Work directly inside the currently opened repository.

I will use:
- GitHub for source control and version history.
- Visual Studio Code for development.
- OpenAI Codex for AI-assisted implementation.
- InfinityFree for free hosting and deployment.

Bolt.new is NOT being used.

The final website must be a real working application, not just a mockup or screenshot.

==================================================
1. IMPORTANT WORKING RULES
==================================================

1. Inspect the existing repository before changing anything.
2. Preserve the existing README.md and Git configuration.
3. Never delete or overwrite existing files without a clear reason.
4. Do not create a nested project directory. The website must live in the repository root.
5. Do not ask me to manually write code that you can implement yourself.
6. Work autonomously through implementation, testing, debugging and documentation.
7. Explain important technical decisions in simple language.
8. Do not invent personal information, achievements, grades, certificates, employment history or project descriptions.
9. If information is missing, use clearly marked editable placeholders or ask me for the missing information.
10. Never publish private information, passwords, API keys, phone numbers, home addresses or personal account credentials.
11. Do not buy subscriptions or use paid services.
12. Do not claim that something was tested, deployed or verified unless it actually was.
13. Do not fabricate test results, screenshots, commits or AI review findings.
14. Keep the implementation compatible with free InfinityFree hosting.
15. Do not stop after generating a plan. Implement the complete website.

Before implementation, provide a short repository inspection summary and a proposed implementation plan. Then proceed with implementation without waiting for approval for ordinary, reversible development decisions.

Stop and ask me only if a decision requires private personal information, an external account, payment, credentials or an irreversible action.

==================================================
2. PROJECT PURPOSE
==================================================

Create a modern personal portfolio website presenting me as a KBTU student interested in programming, mathematics, artificial intelligence and software development.

The website must look like a real professional developer portfolio.

Design direction:
- Modern, minimal and premium.
- Dark navy / charcoal background with carefully selected accent colors.
- Clean typography.
- Strong visual hierarchy.
- Smooth but restrained animations.
- Professional project cards.
- Responsive navigation.
- Excellent mobile experience.
- No excessive gradients, glowing effects or unnecessary decoration.
- Avoid generic AI-generated website appearance.

The result should look like a carefully designed personal portfolio, not a university assignment template.

==================================================
3. TECHNOLOGY AND ARCHITECTURE
==================================================

Use:
- React
- TypeScript
- Vite
- Modern CSS
- Lucide icons or another properly licensed icon library, if necessary.

Use a maintainable component-based architecture.

Important hosting constraint:
The final production build must be deployable to InfinityFree by uploading the contents of the build output directory to public_html.

Do not require:
- Node.js on the hosting server.
- A paid backend.
- A paid database.
- A paid API.
- Server-side services that InfinityFree does not support.

The site must work as a static production build.

Use local assets and local content wherever possible.

Avoid unnecessary dependencies. Explain why each additional dependency is needed.

==================================================
4. PERSONAL INFORMATION AND CONTENT
==================================================

Use only confirmed information.

Known public profile:
- GitHub: https://github.com/sattaruly-myz
- GitHub username: sattaruly-myz
- Repository: personal-portfolio
- University: Kazakh-British Technical University (KBTU).

My GitHub profile currently contains these public repositories:
- ads-prep
- PP2-PYTHON
- AI-Safety-Course
- labs-pp1

You may display repository names and link to their GitHub pages.

However:
- Do not invent what these projects do.
- Do not claim they are completed products unless verified.
- Inspect public repository information when available.
- If the project description is unclear, use a neutral description or leave an editable placeholder.

Do not invent:
- Exact degree or major.
- Graduation date.
- GPA or grades.
- Awards.
- Certificates.
- Work experience.
- Professional qualifications.
- Contact email.
- Phone number.

Create a central personal content configuration file so I can easily edit personal details later.

Use clearly identifiable placeholders for missing information, for example:
[ADD YOUR MAJOR]
[ADD YOUR HIGH SCHOOL]
[ADD YOUR HOBBIES]
[ADD YOUR CAREER GOAL]

Do not show ugly placeholder text on the published site. Hide incomplete optional sections or use neutral wording until I provide the information.

==================================================
5. REQUIRED WEBSITE PAGES AND SECTIONS
==================================================

Create the following main sections:

A. HOME
- Professional introduction.
- My name.
- Short personal statement.
- University/student information only when confirmed.
- Main navigation.
- Prominent language selector.
- Call-to-action buttons such as View Projects and Contact Me.
- Attractive hero section.

B. ABOUT ME
- Personal introduction.
- Academic interests.
- Programming and technology interests.
- Learning goals.
- A short professional biography.

C. EDUCATION
- KBTU.
- Major or programme, editable until confirmed.
- Previous high school, editable until confirmed.
- Education timeline.
- No fabricated dates or qualifications.

D. SKILLS
- Programming languages.
- Development tools.
- Technologies.
- AI and software interests.
- Use categories and realistic skill descriptions.
- Do not invent proficiency levels. Make skill levels editable or omit them.

E. PROJECTS
- Display GitHub projects as attractive cards.
- Include project name, description, technology tags and GitHub link.
- Use verified information only.
- Include a clear link to the GitHub repository.
- Make it easy to add future projects.

F. LEARNING PORTFOLIO
- Selected subjects and learning activities.
- Mathematics, programming and AI-related topics where appropriate.
- Keep content editable.
- Do not invent grades or academic achievements.

G. HOBBIES AND INTERESTS
- Editable content.
- Use neutral placeholders until I provide details.

H. FUTURE GOALS
- Learning and career aspirations.
- Use editable, realistic wording.
- Do not invent a specific job offer or employment history.

I. CONTACT
- GitHub profile link.
- Other professional links only when confirmed.
- A privacy-conscious contact method.
- Do not expose my private contact details.

J. FOOTER
- Name.
- GitHub link.
- Copyright year generated dynamically.
- Language selector or navigation links.

==================================================
6. THREE-LANGUAGE REQUIREMENT
==================================================

The website MUST support three complete languages:

1. Kazakh — Қазақша.
2. Russian — Русский.
3. English.

This is a mandatory requirement.

Implement a real language-switching system.

Requirements:
- Every main section must be translated.
- All navigation labels must be translated.
- All buttons must be translated.
- All form labels and validation messages must be translated.
- All empty states and error messages must be translated.
- All page titles and metadata must be translated where applicable.
- No mixed-language interface.
- No untranslated placeholder text in the active language.

The language selector must be visible and accessible from every main page or section.

Recommended language selector:
KZ | RU | EN

The selected language should persist after page reload using localStorage.

Use a centralized translation structure, for example:

src/i18n/
  kk.ts
  ru.ts
  en.ts
  index.ts

Do not scatter translated strings throughout components.

Set the correct document language attribute:
kk, ru or en.

Use UTF-8 everywhere.

Pay special attention to Kazakh-specific characters and Cyrillic rendering.

Review translations for natural language and consistent terminology. Do not rely on untranslated machine-generated text.

==================================================
7. RESPONSIVE DESIGN AND ACCESSIBILITY
==================================================

The website must work on:
- Desktop.
- Laptop.
- Tablet.
- Mobile phones.

Requirements:
- Mobile navigation menu.
- No horizontal overflow.
- Responsive project cards.
- Readable typography.
- Appropriate spacing.
- Accessible color contrast.
- Keyboard navigation.
- Visible focus states.
- Semantic HTML.
- Proper heading hierarchy.
- Descriptive image alt text.
- Accessible buttons and links.
- Reduced-motion support.
- Meaningful page titles.

Test at common viewport sizes:
- 1920 × 1080
- 1366 × 768
- 768 × 1024
- 390 × 844
- 360 × 800

Do not treat a desktop-only layout as complete.

==================================================
8. FUNCTIONAL REQUIREMENTS
==================================================

Implement and verify:

FR-01: The homepage displays a clear personal introduction.

FR-02: Visitors can navigate between all main sections.

FR-03: Visitors can switch between Kazakh, Russian and English.

FR-04: The selected language persists after reloading.

FR-05: The Projects section displays verified project information.

FR-06: GitHub project links open the correct destinations.

FR-07: The navigation works on desktop and mobile.

FR-08: The contact section provides safe professional links.

FR-09: All main content is available in all three languages.

FR-10: The site displays correctly at supported viewport sizes.

Also define at least six non-functional requirements covering:
- Usability.
- Accessibility.
- Privacy.
- Security.
- Performance.
- Maintainability.

Create stable IDs for requirements, user stories and acceptance criteria.

==================================================
9. TESTING AND QUALITY ASSURANCE
==================================================

Create a proper test strategy.

At least 12 distinct tests are required.

Cover:
1. Homepage rendering.
2. Main navigation.
3. Kazakh language switching.
4. Russian language switching.
5. English language switching.
6. Language persistence after reload.
7. Project cards rendering.
8. GitHub links.
9. Mobile navigation.
10. Responsive layout.
11. Keyboard accessibility.
12. Missing optional content.
13. Document language attribute.
14. Invalid navigation or unavailable content.
15. Privacy-sensitive content checks.

You may add more tests.

Use suitable automated tools such as Vitest and React Testing Library.

Run:
- npm run test
- npm run typecheck
- npm run lint
- npm run build

Fix genuine problems before declaring success.

Do not claim that manual testing by another person has been completed. Leave that for me to perform.

Create a requirements traceability matrix mapping:
Requirement ID → Acceptance Criteria → Test ID → Result.

Record actual results only.

==================================================
10. SECURITY AND PRIVACY
==================================================

Perform a practical security review.

Check:
- No API keys or secrets in source files.
- No private personal data.
- No unnecessary external scripts.
- Safe handling of external links.
- No unsafe HTML injection.
- Appropriate form validation if a form exists.
- No unnecessary tracking.
- No unnecessary permissions.
- HTTPS-ready deployment.

Do not create a fake login system.

Do not store personal messages or credentials in localStorage.

If a contact form requires a backend, do not pretend that a frontend-only form sends messages. Use a safe alternative such as a GitHub contact link or a clearly explained email link.

Create a short security and privacy document listing actual findings and limitations.

==================================================
11. SOFTWARE DESIGN AND DOCUMENTATION
==================================================

Create the following project documentation:

README.md:
- Project overview.
- Features.
- Technology stack.
- Installation.
- Development commands.
- Test commands.
- Build instructions.
- Deployment instructions.
- Project structure.

AGENTS.md:
- Project purpose.
- Technology stack.
- Architecture.
- Coding conventions.
- Allowed and prohibited changes.
- Commands for testing, linting, typechecking and building.
- Acceptance criteria.
- Security and privacy rules.

Create a docs/ directory containing:

docs/
  requirements/
    requirements.md
    user-stories.md
    agile-backlog.md
  design/
    sitemap.md
    wireframes.md
    architecture.md
    diagrams/
      use-case.mmd
      component-diagram.mmd
  quality/
    test-plan.md
    traceability-matrix.md
    security-review.md
  deployment/
    infinityfree-guide.md
    deployment-checklist.md
  ai-workflow/
    initial-prompt.md
    interaction-log.md
    code-review.md

The UML/diagram source must be editable Mermaid or PlantUML.

Create at least two iterations in the Agile backlog.

Do not fabricate teacher checkpoint feedback. Mark checkpoint feedback as pending if it has not happened.

==================================================
12. AI WORKFLOW AND CODE REVIEW
==================================================

This assignment requires at least six meaningful AI interactions covering:
- Planning.
- Implementation.
- Testing.
- Debugging.
- Refactoring.
- Review.

Preserve this exact initial prompt in:
docs/ai-workflow/initial-prompt.md

Create an AI workflow log template.

For each actual interaction, record:
- Date.
- Tool name.
- Model name, only if visible.
- Prompt summary.
- Output used.
- Problems found.
- Changes made.
- Verification source.

Do not invent model names or historical conversations.

Perform an agentic code review against:
- Requirements.
- Security.
- Accessibility.
- Maintainability.
- Multilingual completeness.

Identify at least five genuine findings.

For each finding, record:
- Finding ID.
- Severity.
- Affected file.
- Evidence.
- Recommendation.
- Whether accepted, corrected or rejected.
- Verification result.

Document:
- At least three accepted suggestions.
- At least one corrected suggestion.
- At least one rejected suggestion with a reason.

Do not invent findings just to meet the required count. Inspect the actual code and verify each finding.

==================================================
13. INFINITYFREE DEPLOYMENT PREPARATION
==================================================

Prepare the website for InfinityFree free hosting.

Requirements:
- Production build must work.
- Static assets must resolve correctly.
- Configure Vite base paths appropriately for root hosting.
- Ensure direct page navigation works.
- Avoid unsupported server-side dependencies.
- Create clear upload instructions for the contents of dist/ to public_html.
- Include HTTPS verification steps.

Do not ask me for my InfinityFree password.
Do not access my hosting account.
Do not claim the website is deployed.

I will create the hosting account and perform the upload myself.

After deployment, I will provide the public URL so we can verify the live website.

Create a deployment checklist and a Demo.txt template containing:
- Public HTTPS URL.
- Final commit ID.
- Launch date.
- Known limitations.

Leave unknown values blank.

==================================================
14. GIT AND VERSION CONTROL
==================================================

Use the existing Git repository.

Before changes:
- Check git status.
- Check current branch.
- Check existing files.
- Preserve the original README and initial commit.

After meaningful milestones:
- Review git diff.
- Explain what changed.
- Create meaningful commits only when safe and authorized.
- Never force-push.
- Never delete repository history.
- Never commit secrets or personal credentials.

Suggested commit milestones:
1. Initial project scaffold.
2. Main layout and design.
3. Multilingual implementation.
4. Content and projects.
5. Accessibility and responsive improvements.
6. Tests and quality improvements.
7. Documentation and deployment preparation.

Do not create fake commit history or claim commits were made if they were not.

==================================================
15. DESIGN QUALITY EXPECTATIONS
==================================================

I want a high-quality result.

Do not create a generic template with:
- A basic navbar.
- A plain heading.
- Three ordinary cards.
- A generic footer.

Instead, create a coherent visual identity.

Pay attention to:
- Typography pairing.
- Spacing system.
- Consistent colors.
- Section rhythm.
- Hover and focus states.
- Project presentation.
- Mobile navigation.
- Smooth scrolling.
- Subtle animations.
- Clear calls to action.

Use real content and verified links.

Do not use random stock images as decoration. Prefer CSS-based visual elements, simple icons and genuine project screenshots if I provide them.

The design must remain lightweight and fast.

==================================================
16. EXECUTION PLAN
==================================================

Work in these phases:

PHASE 0 — Repository inspection
Inspect files, Git state, Node/npm versions and existing configuration.
Do not overwrite existing files.

PHASE 1 — Requirements and architecture
Prepare requirements, user stories, acceptance criteria, backlog, sitemap and diagrams.

PHASE 2 — Project setup
Create the application structure and configure dependencies.

PHASE 3 — Main implementation
Build the complete responsive portfolio.

PHASE 4 — Multilingual implementation
Complete Kazakh, Russian and English translations.

PHASE 5 — Quality and accessibility
Implement tests, accessibility improvements and responsive checks.

PHASE 6 — Security review
Inspect privacy, secrets, dependencies and external links.

PHASE 7 — Agentic code review
Perform the review, verify findings and implement justified corrections.

PHASE 8 — Documentation
Complete README, AGENTS.md and docs/ files.

PHASE 9 — Final verification
Run all available automated checks, inspect the production build and report actual results.

PHASE 10 — Deployment preparation
Prepare InfinityFree instructions and a deployment checklist. Do not deploy without my participation.

==================================================
17. FINAL ACCEPTANCE CRITERIA
==================================================

The project is complete only when:

- The website builds successfully.
- The website works locally.
- All three languages work.
- Language selection persists.
- All required content sections exist.
- No fabricated personal information appears.
- Desktop and mobile layouts work.
- Navigation and links work.
- At least 12 distinct tests are implemented and executed.
- Typecheck passes.
- Lint passes.
- Production build passes.
- Security and privacy review is documented.
- AI review findings are recorded with evidence.
- README.md and AGENTS.md are complete.
- Mermaid/PlantUML diagram sources exist.
- InfinityFree deployment instructions are ready.
- No fake deployment claims or fabricated manual test results exist.

==================================================
18. FINAL RESPONSE FORMAT
==================================================

When implementation is complete, provide:

1. Summary of the website.
2. Technology stack.
3. Final project structure.
4. Implemented features.
5. Languages and translation coverage.
6. Tests implemented and actual results.
7. Typecheck, lint and build results.
8. Security review findings.
9. AI code review findings.
10. Git changes and actual commit IDs.
11. Files created in docs/.
12. Remaining tasks requiring my participation.
13. Exact instructions for running the website locally.
14. Exact instructions for deploying to InfinityFree.

Be honest and precise.

If something is incomplete, say so clearly.

Your primary goal is to deliver a working, professional, maintainable, multilingual personal portfolio website that satisfies the KBTU TSIS #01 requirements and is ready for my final review and deployment.