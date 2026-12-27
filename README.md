# Portfolio site

Ricky Holtz's portfolio website, built as a static Astro site. See [AGENTS.md](AGENTS.md) for engineering rules, [decisions/](decisions/README.md) for architectural rationale, and [CHANGELOG.md](CHANGELOG.md) for published milestones.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev` for a local server. `npm run build` writes the static site to `dist/`; `npm run preview` serves that output. The generated directory is ignored by Git.

## Content

The eight case studies live in `src/content/work/*.mdx`. Each MDX file has structured frontmatter for its title, hero, resources, related project, and homepage placement. Its body contains the problem, project narrative, and reflection. Use the shared `CaseSection` and `Figure` components to place narrative sections and captioned images.

`src/pages/work/[slug].astro` generates the existing `/work/<slug>/` URLs. The homepage draws its six featured cards from `featuredOrder`; leave that field absent to keep a case study available by URL without listing it on the homepage. Public documents and legacy background images live under `public/assets/`. Content images use Astro's responsive image component.

## Review and deployment

Create a short lived branch from `main` and submit a pull request back to `main`. Run `npm run check` and `npm run build`, then inspect changed pages at phone and desktop widths before merging. GitHub Actions validates pull requests. A merge to `main` builds the site, updates `gh-pages` with only generated files, and deploys that build to GitHub Pages. Do not edit `gh-pages` directly.

## Publishing configuration

`main` is the default branch. In **Settings → Pages**, the source is **GitHub Actions**, and `rickyholtz.com` is the custom domain. The domain file is `public/CNAME`. The workflow writes generated files to `gh-pages` and deploys the same build directly through GitHub Pages. GitHub does not trigger a Pages build when its built-in workflow token pushes a branch, so the explicit Pages deployment step is required. After each deployment, check the public homepage and any changed pages or assets.

## Version history

Pull requests and Git history track routine edits. For a noteworthy published milestone, update `CHANGELOG.md` and the `package.json` version in the same change, then tag the source commit after verifying the deployment. Changesets is not installed; this site has no package publishing or automated versioning step.
