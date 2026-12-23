# Portfolio site

Ricky Holtz's portfolio website, built as a static Astro site. See [AGENTS.md](AGENTS.md) for the engineering principles and content rules.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev` for a local server. `npm run build` writes the static site to `dist/`; `npm run preview` serves that output. The generated directory is ignored by Git.

## Content

The eight case studies live in `src/content/work/*.mdx`. Each MDX file has structured frontmatter for its title, hero, resources, related project, and homepage placement. Its body contains the problem, project narrative, and reflection. Use the shared `CaseSection` and `Figure` components to place narrative sections and captioned images.

`src/pages/work/[slug].astro` generates the existing `/work/<slug>/` URLs. The homepage draws its six featured cards from `featuredOrder`; leave that field absent to keep a case study available by URL without listing it on the homepage. Public documents and legacy background images live under `public/assets/`. Content images use Astro's responsive image component.

## Review and deployment

Create a short lived branch from `gh-pages` and submit a pull request. Run `npm run check` and `npm run build`, then inspect changed pages at phone and desktop widths before merging. GitHub Actions validates pull requests and publishes the site when changes reach `gh-pages`.

Before the first Astro deployment, check the repository's GitHub Pages settings: choose **GitHub Actions** as the source and keep `rickyholtz.com` as the custom domain. The domain file is `public/CNAME`. Confirm DNS and verify the public homepage and all eight case studies after the first deployment.
