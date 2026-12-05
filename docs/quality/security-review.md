# Security and privacy review

## Findings

- No API keys, passwords, private email, phone number or home address were added.
- The only persisted data is the chosen language (`portfolio-language`) in localStorage; it contains no personal messages or credentials.
- No contact form or fake message submission is present. Contact goes to the public GitHub profile.
- No analytics, tracking script, backend, database, or external content embed is present.
- External project and profile links use `target="_blank"` with `rel="noreferrer"`.
- No raw HTML injection or dynamic HTML rendering is used.
- Google Fonts was deliberately not used; typography relies on local system fonts.
- All site transport security after upload depends on the hosting provider and HTTPS configuration. HTTPS has not been verified because the site is not deployed.

## Limitations

Package versions are declared, but npm was unavailable so dependency installation, lockfile creation, vulnerability auditing and production build verification are pending. Public repository contents were not reliably discoverable during search; project cards therefore make no claims beyond repository names and direct URLs.
