# Architecture

The browser loads `index.html`, which mounts `src/main.tsx`. `App.tsx` renders a semantic sequence of anchor-addressable sections, reads confirmed identity/education/repository data from `content.ts`, and selects all visible copy from the typed `i18n/index.ts` dictionaries. Language state is held in React; the visitor's selected language alone is persisted to localStorage. A guarded effect updates the root HTML `lang`, document title and description while preserving the current URL hash.

Vite bundles React, CSS and Lucide SVG icons into a static `dist/` directory. The default production build uses `/personal-portfolio/` for the existing GitHub Pages project site. `build:infinityfree` overrides that with `/` for the root of a free subdomain. There is no backend, remote font, analytics or external runtime asset dependency. Only visitors' deliberate outbound repository/profile links leave the site.

```mermaid
flowchart LR
  HTML[index.html] --> Entry[main.tsx]
  Entry --> App[App.tsx]
  App --> Content[content.ts]
  App --> I18N[i18n/index.ts]
  App --> Styles[styles.css]
  App --> Storage[localStorage: language only]
  App --> GH[Public GitHub links]
  App --> BuildPages[Vite dist: base /personal-portfolio/]
  App --> BuildRoot[Vite dist: base /]
```
