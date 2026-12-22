# rey-devp · Portfolio

Personal portfolio of **Raihan Aditya Hermawan** — software engineer based in Bandung, Indonesia.
Monochrome, editorial design built with Astro and Tailwind CSS.

## Tech Stack

- [Astro](https://astro.build) v5 (static output)
- [Tailwind CSS](https://tailwindcss.com) v4 (via `@tailwindcss/vite`)
- Space Grotesk (Google Fonts)
- Vanilla TypeScript for interactions (theme toggle, mobile menu, reveal-on-scroll, contact form)

No UI framework, no runtime dependencies on the client beyond the bundled scripts.

## Development

```bash
npm install     # install dependencies
npm run dev     # start dev server at http://localhost:4321
npm run build   # build to ./dist
npm run preview # preview the production build
```

## Project Structure

```
public/            static assets served as-is (resume, certificates, favicon)
src/
  assets/          images processed by Astro (profile photo)
  components/      section components (Hero, Capabilities, Projects, ...)
  data/site.ts     single source of truth for profile & content data
  layouts/         BaseLayout (head, theme bootstrapping, navbar/footer)
  pages/           routes (/, /projects, /projects/[slug])
  scripts/         client-side helpers
  styles/          global.css (Tailwind + design tokens)
docs/              content inventory from the pre-Astro site
```

## Deployment

Deployed to GitHub Pages at <https://rey-devp.github.io/rey-devp/>.
`site` and `base` are configured in `astro.config.mjs`; the build output in `dist/` is published by GitHub Actions.
