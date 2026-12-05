# GitHub Pages deployment

## One-time repository setting

1. Open `https://github.com/sattaruly-myz/personal-portfolio`.
2. Select **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Do not choose **Deploy from a branch**. The repository workflow builds and deploys the Vite output.

No secrets or custom Actions variables are required. The workflow uses the repository's `GITHUB_TOKEN` with only the Pages deployment permissions it needs.

## Workflow behavior

`.github/workflows/deploy.yml` runs on pushes to `main` and can also be started manually from the Actions tab. It checks out the repository, uses Node.js 24, runs `npm ci`, runs `npm run build`, uploads only `dist/` as the Pages artifact, and deploys that artifact to the `github-pages` environment. Deployment is restricted to `main`.

Vite uses `/personal-portfolio/` as its base path so generated JavaScript and CSS assets resolve under the project site URL. The site uses section anchors (`#about`, `#projects`, and others), not server routes, so GitHub Pages does not need a rewrite or fallback file for navigation.

## Verify a deployment

After the workflow commit is pushed, open **Actions** in the repository and inspect the latest **Deploy to GitHub Pages** run. Wait until both build and deploy jobs succeed before treating the site as live. The expected URL is:

`https://sattaruly-myz.github.io/personal-portfolio/`

The deployment has not been run from this local workspace, so its success and public availability are not yet verified.
