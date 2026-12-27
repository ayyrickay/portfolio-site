# Project guidance

This portfolio is a small, static site. Keep changes easy to review and keep the published site fast, readable, and accessible on a phone.

Read the records in [decisions/](decisions/README.md) for the reasons behind the architecture and [CHANGELOG.md](CHANGELOG.md) for published milestones.

## Engineering principles

- Keep shared page structure in Astro layouts and components. Store project data in the content collection, and avoid copying project cards or related-project details into templates.
- Write styles for small screens first, then add `min-width` breakpoints. Preserve the current visual design during the Astro migration unless an accessibility fix requires a visible change.
- Treat mobile data use as a design constraint. Use responsive image sizes for content images, defer images below the fold, and avoid loading decorative images on small screens when they are not shown.
- Use semantic HTML, meaningful image descriptions, visible keyboard focus, sufficient color contrast, and reduced-motion behavior. Check the rendered page rather than assuming the source guarantees accessibility.
- Keep animation purposeful and light. Prefer CSS transitions and short animations; avoid heavy animation libraries and parallax.
- Keep JavaScript and dependencies small. Favor static HTML and CSS when they can provide the behavior.

## Content and routes

- All eight case studies remain available at `/work/<slug>/`. Six appear on the homepage in the current order.
- Case studies live in an MDX content collection. Keep prose in the body; use typed fields for metadata, hero media, resources, related projects, and homepage placement. Use shared components for in-story figures and captions.
- Do not put HTML strings in YAML frontmatter. Preserve project text, links, images, PDFs, and public URLs when converting content.

## Workflow

- Work on a short-lived branch from `main` and review changes before merging into `main`. Keep the production deployment working until the Astro build passes parity checks.
- Run `npm run check` and `npm run build`, then inspect the generated routes and assets. For layout or content changes, check at phone and desktop widths. For interaction changes, use a keyboard and reduced-motion setting.
- GitHub Actions validates pull requests to `main`, writes the build output to `gh-pages` after a merge to `main`, and deploys that same build to GitHub Pages. Keep source on `main` and generated output on `gh-pages`; never edit built files by hand. Verify the repository's Pages source and custom domain settings before cutover.
- Add a record under `decisions/` for significant architectural changes. Record noteworthy public milestones in `CHANGELOG.md` and tag the verified source commit; ordinary edits need no version bump.
