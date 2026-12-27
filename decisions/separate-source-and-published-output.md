# Separate source from published output

**Status:** Accepted; production cutover pending.

## Context

The legacy repository used `gh-pages` for source and publication. Astro generates a `dist/` directory, so merging source changes into that branch would mix editable files with build output.

## Decision

Use `main` for source and pull requests. A merge to `main` runs validation and build, updates `gh-pages` with generated files, and deploys the same build through GitHub Pages Actions. Keep `CNAME` and `.nojekyll` in the generated output.

## Also considered

Continuing to develop on `gh-pages` would keep source and generated files together. Relying only on a workflow-token push to `gh-pages` would not publish the site: GitHub does not trigger a Pages build for that push.

## Consequences

Contributors edit `main` and never edit `gh-pages` by hand. Before merging the migration, set Pages Source to **GitHub Actions** and retain the `rickyholtz.com` custom domain. The explicit Pages deployment is required even though the generated files are also committed to `gh-pages`.
