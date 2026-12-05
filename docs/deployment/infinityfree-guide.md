# InfinityFree free-subdomain deployment guide

The InfinityFree deployment is not complete. This guide prepares the static build and owner-operated upload; no hosting account has been accessed. The assignment requires a free InfinityFree subdomain and public HTTPS verification.

## 1. Create the hosting account and free subdomain

1. Create an InfinityFree account using its current official client area and complete the requested account-confirmation steps.
2. Create a free hosting account and choose an available free subdomain. Do not purchase a domain or paid plan for this assignment.
3. Record the public subdomain. For the provider's automatic free-subdomain SSL, use the direct subdomain without a `www.` prefix. InfinityFree currently says free subdomains have system-wide HTTPS by default; `www` and sub-subdomains are not covered by that wildcard certificate. See the [current InfinityFree SSL guidance](https://forum.infinityfree.com/t/why-ssl-doesnt-work-on-www-subdomains-and-other-free-subdomain-ssl-issues/116209).

## 2. Build for the domain root

From the repository root, with Node.js 20+ and npm installed:

```sh
npm ci
npm run build:infinityfree
```

This command builds with Vite base `/`, which is appropriate when `index.html` is served from the subdomain root. The normal `npm run build` uses `/personal-portfolio/` for GitHub Pages and is not the InfinityFree build. Confirm that `dist/index.html` exists and the referenced `dist/assets/` files are present. Keep the directory structure unchanged.

InfinityFree does not provide Node.js or command-line build tools on its free hosting; build locally (or with separate CI) and upload only the generated site. The provider's [hosting guidance](https://forum.infinityfree.com/t/uploading-into-file-manager/113356) notes that React/Vite must be built elsewhere.

## 3. Upload the contents of `dist/`

Use either the provider's web file manager or an FTP client.

### Web file manager

1. Open the selected hosting account and launch its file manager. InfinityFree replaced the older MonstaFTP tool with a [web-based file manager](https://forum.infinityfree.com/t/introducing-our-new-web-based-file-manager/115714).
2. Open the document directory assigned to the selected domain. Verify the exact directory in the account's domain list. It is commonly named `htdocs`; addon/subdomains can use a domain-specific directory. The provider explains that uploads must go into the domain's configured document root, not necessarily a generic `public_html` folder ([directory guidance](https://forum.infinityfree.com/t/how-to-locate-root-directory/88595)).
3. Upload the **contents** of local `dist/` (the `index.html` file and the `assets/` directory) directly into that document root. Do not upload the outer `dist` folder as a nested site directory.

### FTP

1. In the account details, locate the FTP hostname, username, password and configured website directory. FTP credentials are separate from the client-area login; never put them in this repository.
2. Connect with an FTP client and open the domain's configured document root (commonly `htdocs`).
3. Transfer the contents of `dist/` and preserve the exact `assets/` subdirectory and filenames. See the provider's [FTP upload instructions](https://infinityfree.net/support/how-to-upload-files-with-ftp/).

If an older site already occupies the document root, make an owner-held backup before replacing files. This guide does not delete any account files.

## 4. Verify the public release

1. Open the subdomain using its HTTPS URL without `www` and confirm the certificate is valid.
2. Check every section link, all three language buttons, language persistence after reload, repository links, mobile menu and local CSS/JavaScript assets.
3. Test on desktop and a phone-sized viewport. Confirm that refreshing the root page works; this site uses hash anchors instead of server routes, so it does not require a history fallback rule.
4. Ask a second person to complete a short navigation/language task and record only anonymized observations for the assignment.
5. Record the verified HTTPS URL, selected release commit, actual launch date and known hosting limits. Do not enter hosting passwords or private contact details.

## Hosting limitations to disclose

InfinityFree free hosting is designed for static pages and other limited shared-host workloads. It does not build React/Vite code on the server, and its free tier has provider-enforced resource and usage limits. This portfolio needs no server features, but availability and service limits remain outside this repository's control. Review InfinityFree's [allowed-use and resource guidance](https://forum.infinityfree.com/t/what-can-i-do-with-my-hosting-account/49316) before launch. Free-subdomain HTTPS uses the provider's managed certificate, and the `www` prefix is not covered as described above.

## Current release record

- Public HTTPS URL: **pending owner account and deployment**
- Final selected commit: **pending release selection**
- Launch date: **pending**
- Hosting limitation: **static output only; no build tools on the free server; provider resource/usage limits apply**
- Deployment status: **not deployed; no public InfinityFree URL supplied or tested**
