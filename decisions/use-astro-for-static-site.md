# Use Astro for a static portfolio

**Status:** Accepted; production cutover pending.

## Context

The portfolio has a small number of pages and does not need a client-side application. The Jekyll site repeats page structure and stores complex project content in frontmatter. A redesign is planned, but changing the framework and visual design together would make content and layout differences harder to review.

## Decision

Use Astro to generate static HTML. First preserve the current design, content, domain, and `/work/<slug>/` routes. Treat the later redesign as separate work.

## Also considered

Continue with Jekyll, or create a newly designed Astro site and migrate content into it in one step. The first keeps the frontmatter workarounds; the second combines two large changes that are easier to assess separately.

## Consequences

Shared Astro layouts and components replace repeated Jekyll templates. The existing site can be compared page by page with the Astro output before changing the design. The new build requires Node.js and Astro rather than the old Jekyll and Gulp setup.
