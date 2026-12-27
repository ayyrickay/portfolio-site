# Architectural decisions

This file records why the portfolio is built this way. [AGENTS.md](AGENTS.md) holds the day-to-day rules for changing it. Update this file when an architectural choice changes; keep earlier decisions visible and mark them superseded rather than silently rewriting history.

## 1. Use Astro for a static portfolio

**Status:** Accepted for the Astro migration; production cutover pending.

The portfolio has a small number of pages and does not need a runtime application. Astro produces static pages while letting shared layouts and components replace repeated Jekyll templates. The first migration keeps the current design, content, domain, and `/work/<slug>/` routes so the later visual redesign can be reviewed separately.

## 2. Keep case study prose in MDX bodies

**Status:** Accepted.

The Jekyll case studies used large YAML frontmatter blocks, including HTML for image and caption placement. Each case study is now an MDX content entry: typed frontmatter holds metadata, resources, relationships, and homepage placement; the body holds the narrative and shared section and figure components. This makes editorial changes easier to read and avoids HTML strings in YAML. All eight case studies have routes, while `featuredOrder` selects the six homepage cards.

## 3. Build for phones and modest connections

**Status:** Accepted.

The existing design was built around small screens and restrained effects. Keep the Sass structure while preserving the design, use responsive image output for content images, load below-the-fold images lazily, and avoid downloading decorative images where they are hidden on small screens. Preserve the old public image and document URLs under `public/assets/` so existing links continue to work. Keep visible focus, meaningful alternatives, contrast, and reduced-motion support alongside performance work.

## 4. Separate source from published output

**Status:** Accepted for the Astro migration; production cutover pending.

`main` is the source and pull request branch. A merge to `main` runs the checks and build, writes generated files to `gh-pages`, and deploys the same build with GitHub Pages Actions. `gh-pages` contains the deployable site, including `CNAME` and `.nojekyll`, and is not edited by hand. The explicit Pages deployment is necessary because a branch push made with the workflow's built-in GitHub token does not trigger a Pages build. The Pages source must be set to GitHub Actions before the migration merges.

## 5. Track site milestones without Changesets

**Status:** Accepted for now; revisit if the repository starts publishing packages or needs automated release notes.

This is one private site, so each merge can deploy without a package release step. Use pull requests and Git history for routine changes. Record noteworthy published milestones in [CHANGELOG.md](CHANGELOG.md) and tag the corresponding source commit after the deployment is verified. Keep `package.json`'s version aligned with those milestones; do not bump it for every content edit or create a tag before the site is live.
