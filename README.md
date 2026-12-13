# ahnaf-samin-portfolio

Source for my personal site: [ahnaf-samin-portfolio.vercel.app](https://ahnaf-samin-portfolio.vercel.app)

It has my work, projects, papers and a short blog. The home page has a small physics scene built with Matter.js.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Matter.js for the physics, Lenis for scrolling. Blog posts are Markdown files with front matter.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| Path | What |
|---|---|
| `src/data/profile.ts` | All the text on the site: experience, projects, papers, links |
| `src/components/` | Home page, physics stage, scroll reveal |
| `content/blog/` | Blog posts in Markdown |
| `public/` | CV, images, favicon |

Deployed on Vercel from `main`.
