# Keep accessibility and motion lightweight

**Status:** Accepted.

## Context

The site aims for readable contrast, keyboard access, and purposeful animation without heavy motion libraries or parallax. Framework migration can accidentally change heading structure, link labels, or motion behavior even when a page looks similar.

## Decision

Use semantic HTML, meaningful image descriptions, visible focus styles, and a reduced-motion option. Keep animations short and primarily in CSS. Preserve concise visible link labels while giving screen readers enough context to distinguish project links.

## Also considered

Heavy animation libraries and parallax would add code and motion without serving the portfolio's core content. Relying only on visual comparison would miss accessibility regressions.

## Consequences

Layout and interaction changes need checks at phone and desktop widths, with a keyboard and reduced-motion setting when relevant. Accessibility fixes may cause small visual changes, but they should remain consistent with the site's design.
