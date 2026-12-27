# Portfolio site

Ricky Holtz's portfolio website, built as a static Astro site. See [AGENTS.md](AGENTS.md) for engineering rules, [decisions/](decisions/README.md) for architectural rationale, and [CHANGELOG.md](CHANGELOG.md) for published milestones.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev` for a local server. `npm run build` writes the static site to `dist/`; `npm run preview` serves that output. The generated directory is ignored by Git.

## Content

The eight case studies live in `src/content/work/*.mdx`. Each MDX file has structured frontmatter for its title, hero, resources, related project, and homepage placement. Its body contains the problem, project narrative, and reflection. Use the shared `CaseSection` and `Figure` components to place narrative sections and captioned images.

`src/pages/work/[slug].astro` generates the existing `/work/<slug>/` URLs. The homepage draws its six featured cards from `featuredOrder`; leave that field absent to keep a case study available by URL without listing it on the homepage. Public documents and legacy background images live under `public/assets/`. Content images use Astro's responsive image component.

## Review and deployment

Create a short lived branch from `main` and submit a pull request back to `main`. Run `npm run check` and `npm run build`, then inspect changed pages at phone and desktop widths before merging. GitHub Actions validates pull requests. A merge to `main` builds the site, updates `gh-pages` with only generated files, and deploys that build to GitHub Pages. Do not edit `gh-pages` directly.

## One-time GitHub setup

1. Push `main` and make it the repository's default branch. Point new pull requests at `main`.
2. In **Settings → Pages**, choose **GitHub Actions** as the source and keep `rickyholtz.com` as the custom domain. The domain file is `public/CNAME`.
3. Merge the Astro migration into `main`. The workflow updates the `gh-pages` branch and deploys the same build directly through GitHub Pages. GitHub does not trigger a Pages build when its built-in workflow token pushes a branch, so the explicit Pages deployment step is required.
4. Verify the public homepage, résumé PDF, and all eight case studies after the first deployment.

## Version history

Pull requests and Git history track routine edits. For a noteworthy published milestone, update `CHANGELOG.md` and the `package.json` version, then tag the source commit after verifying the deployment. The Astro migration is still unreleased, so it has no release tag yet. Changesets is not installed; this site has no package publishing or automated versioning step.
