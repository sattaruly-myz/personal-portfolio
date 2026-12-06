# Security and privacy review

The complete privacy and ethical risk assessment is maintained in [docs/privacy-and-ethics.md](../privacy-and-ethics.md). The owner designated the displayed email address and Telegram handle as public professional contacts. This source-level review found no API keys, passwords, phone number, home address, grades, student ID, tracking, contact form, backend or external runtime asset dependency in the revised app. The only stored value is the non-sensitive language choice (`portfolio-language`), with guarded reads and writes.

External repository and profile links are deliberate user actions and use `rel="noreferrer"` when opened in a new tab. No raw HTML injection or dynamic HTML rendering is used. Host HTTPS and hosting-account controls remain outside source review. This is not a penetration test or package vulnerability audit; no `npm audit` was run.
