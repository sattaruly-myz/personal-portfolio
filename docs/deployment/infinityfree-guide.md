# InfinityFree deployment guide

1. Install Node.js 20+ with npm on your computer.
2. In the repository root, run `npm install` and `npm run build`.
3. Confirm that the build created `dist/` and that the files inside include `index.html` and `assets/`.
4. In InfinityFree's control panel, create/select the hosting account and its domain. Enable HTTPS for the domain.
5. Use the hosting file manager or FTP client to open that account's `public_html` directory.
6. Upload the **contents** of local `dist/` into `public_html` (not the `dist` directory itself). Keep `index.html` at the root of `public_html`.
7. Visit the public HTTPS URL. Check the home page, project links, each language, a reload after switching language, and a phone-sized layout.
8. If assets fail, confirm that the contents of `dist/` were uploaded without changing folder names. This project uses relative Vite base paths for root hosting.

This project uses anchor navigation and does not need rewrite rules. No hosting account was accessed and no deployment is claimed.
