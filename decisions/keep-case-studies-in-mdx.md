# Keep case study narratives in MDX bodies

**Status:** Accepted.

## Context

The Jekyll case studies used large YAML frontmatter blocks, including HTML for image and caption placement. That made the story hard to read and edit as a document.

## Decision

Use an Astro MDX content collection. Typed frontmatter holds metadata, resources, related projects, and homepage placement. The body holds prose and shared `CaseSection` and `Figure` components. All eight case studies keep their routes; `featuredOrder` selects the six homepage cards.

## Also considered

Moving every field, image, and caption into structured YAML would reproduce the old complexity. Writing each case study directly as an Astro page would make shared metadata and homepage cards harder to manage.

## Consequences

Editors can place figures in the narrative without HTML strings in YAML. The schema catches missing or malformed metadata during the build. Shared presentation stays in components, while project-specific prose stays with each case study.
