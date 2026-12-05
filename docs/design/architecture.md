# Architecture

The browser loads `index.html`, which mounts `src/main.tsx`. `App.tsx` reads verified identity and repository data from `content.ts`, selects all interface copy from `i18n/index.ts`, and renders a static sequence of sections. Language state is stored as a non-sensitive preference in `localStorage`; page language and title are updated on selection. Vite bundles local application code into `dist/` with relative paths. There is no backend or remote data dependency.

```mermaid
flowchart LR
  HTML[index.html] --> Entry[main.tsx]
  Entry --> App[App.tsx]
  App --> Content[content.ts]
  App --> I18N[i18n/index.ts]
  App --> Styles[styles.css]
  App --> Storage[localStorage: language only]
  App --> GH[Public GitHub links]
  App --> Build[Vite static output]
```
