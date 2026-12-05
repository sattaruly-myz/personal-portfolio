# Deployment checklist

- [x] Build the existing GitHub Pages base locally (`npm run build` equivalent); see [test plan](../test-plan.md).
- [ ] Build the root-based InfinityFree version with `npm run build:infinityfree`.
- [ ] Create the owner's free InfinityFree account and free subdomain; no purchase is required.
- [ ] Upload the **contents** of `dist/` into the selected domain's configured document root (commonly `htdocs`), not an assumed `public_html` path.
- [ ] Confirm the direct free subdomain loads over HTTPS without `www`.
- [ ] Check assets, KZ/RU/EN, persistence, anchor navigation, links and phone layout at the public URL.
- [ ] Complete the second-person task and record real anonymized observations.
- [ ] Record public URL, release commit, launch date and known hosting limitations in `Demo.txt`.

## Demo.txt template

```text
Public HTTPS URL:
Final commit ID:
Launch date:
Known limitations:
```

Leave values blank until deployment takes place. Deployment is currently pending; no live InfinityFree URL or release commit has been supplied.
