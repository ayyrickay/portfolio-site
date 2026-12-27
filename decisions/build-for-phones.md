# Build for phones and modest connections

**Status:** Accepted.

## Context

The original site was designed for small screens and tried to avoid unnecessary mobile data use. A large image sent to every device would work visually but cost more data on a phone.

## Decision

Keep the small-screen-first Sass structure during migration. Generate responsive content images, load images below the fold lazily, and avoid loading decorative backgrounds where they are hidden on small screens. Keep legacy public image and document URLs under `public/assets/` so existing links continue to work.

## Also considered

Shipping the original full-size images everywhere would be simpler but would waste bandwidth. Rebuilding all styles during the framework migration would make design parity harder to check.

## Consequences

The generated site has more image variants, but browsers can choose smaller files. The legacy assets remain available at stable URLs, so the repository contains both originals and optimized output during the build. Later redesign work should continue to test phone widths and network cost.
