# Override SVGO selector dependencies until upstream updates

**Status:** Accepted as a temporary dependency fix.

## Context

Astro 7.5.3 depends on SVGO 4.1.0. That SVGO release requests `css-select` 6 and `css-what` 7; `css-select` 6 requests `domutils` 3. The patched releases are `css-what` 8.1.0 and `domutils` 4.1.0 or later, outside those ranges. Astro and `@astrojs/mdx` were already at their current compatible versions when this was identified.

## Decision

Use root npm overrides to resolve `css-select` 7.0.0, `css-what` 8.1.0, and `domutils` 4.1.2. Keep Astro and MDX at their current compatible versions. Commit the resulting lockfile so CI uses the same dependency graph.

## Also considered

Dependabot's suggested downgrade to MDX 5 would break the Astro 7 peer relationship. Overriding only `css-what` and `domutils` would force new major versions into `css-select` 6, which was built against their older majors. Taking `css-select` 7 updates that related group together.

## Consequences

The override crosses SVGO's declared dependency range, so it needs a compatibility check when the lockfile changes. A clean `npm ci`, `npm run check`, `npm run build`, generated-link check, SVGO selector and CSS-inlining smoke checks, and `npm audit` passed with this graph. Remove the overrides once SVGO and Astro support patched versions directly, then repeat those checks.

See the [domutils advisory](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) and [npm override documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-json#overrides).
