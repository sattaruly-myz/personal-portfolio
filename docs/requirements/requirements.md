# Requirements

## Scope

Create a polished, responsive, static personal portfolio for a KBTU student. Confirmed facts are the public name Sattar Uly, university KBTU, GitHub account `sattaruly-myz`, and four user-supplied repository names. No major, dates, grades, work history, certificates, email or hobbies were confirmed.

## Functional requirements

- FR-01: Introduce Sattar Uly and the confirmed KBTU affiliation.
- FR-02: Provide About, Learning, Projects, Interests, Goals and Contact sections.
- FR-03: Show the four known GitHub repositories with direct links and neutral descriptions.
- FR-04: Provide complete Kazakh, Russian and English interface text.
- FR-05: Persist the chosen language locally and set the document `lang` attribute.
- FR-06: Provide working desktop and mobile navigation.
- FR-07: Provide a privacy-conscious contact action via the public GitHub profile.
- FR-08: Produce a static Vite build for upload to InfinityFree.

## Quality requirements

- QR-01: Responsive from 360px mobile to wide desktop.
- QR-02: Keyboard access, visible focus, semantic structure and reduced-motion support.
- QR-03: No invented biography or skill levels; optional unconfirmed details remain hidden.
- QR-04: No secrets, tracking or fake message sending.
- QR-05: Maintainable central content and translation files.

## Acceptance criteria

All major sections and links render; each language can be selected and remains selected after reload; document language changes; mobile navigation can open and close; the application is static-host compatible; automated checks pass on a configured Node/npm environment. Automated check results remain unverified here because npm was unavailable.
