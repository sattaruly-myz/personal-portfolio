# Design decisions and trade-offs

## 1. Keep a single-page, anchor-based portfolio

**Decision:** Keep the established React + TypeScript + Vite architecture and render the portfolio as semantic sections in one page. Use fragment links for navigation rather than adding a routing dependency.

**Reason:** The portfolio is a small collection of related information and needs to work on static hosting. Native anchors support direct section navigation, keyboard use and the existing simple deployment model.

**Trade-off:** Sections do not have unique URLs beyond their hash and all content is loaded together. This is acceptable for the current static portfolio. If the site grows into multiple pages, evaluate routing and host fallback behavior before changing it.

## 2. Centralize all translations in typed dictionaries

**Decision:** Keep complete `en`, `ru` and `kk` dictionaries in `src/i18n/index.ts` and type each language against the same translation shape. Update document language, title and description when the visitor changes language; retain the hash and store only the preference in localStorage.

**Reason:** A shared key structure makes missing sections easier to find and keeps UI components free of scattered language conditionals.

**Trade-off:** The dictionary is one longer module, and translations still need human language review. Current type/runtime checks catch blank or missing keys but cannot prove natural phrasing.

## 3. Show real learning repositories and their status

**Decision:** Feature the personal portfolio alongside `ads-prep`, `PP2-PYTHON`, `AI-Safety-Course`, `labs-pp1` and the owner-described Desmos portrait. Repository cards have direct links, concise summaries, technologies and honest coursework/in-progress labels. The Desmos item has no fabricated public link or preview.

**Reason:** These are the real work examples supplied for this portfolio. Explicit status avoids implying that course tasks are polished or completed products.

**Trade-off:** Coursework is less visually impressive than invented product case studies, and README summaries may change. The owner should re-check links and summaries as repositories evolve; a Desmos graph link can be added if one is supplied.

## 4. Use restrained cyan on graphite and system fonts

**Decision:** Use a graphite palette, cyan highlights, editorial spacing, system font stacks, CSS breakpoints and reduced-motion overrides. Use Lucide icons already present in the dependency tree and the two photographs supplied by the owner. Keep images local, with translated alt text, intrinsic dimensions and responsive crops. Do not add remote fonts.

**Reason:** A quiet palette keeps attention on the owner's work. System fonts and local SVG icons avoid external fetches and keep the deployment self-contained.

**Trade-off:** Personal photography makes the page more recognizable but adds image bytes and exposes the owner's face publicly. The photos are locally served and provided for this purpose; the owner should review their final crops before publishing. System fonts differ slightly between operating systems.

## 5. Build separately for GitHub Pages and InfinityFree

**Decision:** Preserve `base: '/personal-portfolio/'` for the existing Pages workflow and add `npm run build:infinityfree` using a root base `/`.

**Reason:** Pages serves from a repository subdirectory; the InfinityFree site is uploaded to its domain root. One base cannot correctly serve both locations.

**Trade-off:** The owner must run the correct command for each host and upload the matching `dist/`. The Pages workflow continues to run only the Pages build.
