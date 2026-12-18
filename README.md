# Evan Trop — Personal Research Website

Personal academic and research website built with [Astro](https://astro.build/) and Tailwind CSS, designed for automatic zero-downtime deployment to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production static output:

```bash
npm run build
npm run preview
```

## Updating Content

- **Bio, research interests, current work, and timeline**: edit `src/data/profile.ts`
- **Publications, summaries, and links**: edit `src/data/publications.ts`
- **Headshot**: replace `public/images/headshot.jpg`
- **CV PDF**: drop your PDF at `public/cv.pdf` and uncomment the `CV (PDF)` link in `src/data/profile.ts`
- **Custom paper figures**: add an image under `public/images/` and set `image: 'images/your-figure.png'` on any entry in `src/data/publications.ts` to replace its default SVG header graphic

## Deploying to `EvanTrop.github.io` (Zero-Downtime)

This repo includes `.github/workflows/deploy.yml`, which automatically builds and atomically swaps the live GitHub Pages deployment on every push to `main`:

1. To serve the site at **`https://evantrop.github.io`**, rename the GitHub repository to **`EvanTrop.github.io`** (if kept as `personal-website`, it will automatically build with base `/personal-website` and serve at `https://evantrop.github.io/personal-website/`).
2. In your GitHub repository go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push to `main`. GitHub Actions will build `./dist` and deploy atomically with zero downtime—if a build ever fails, the existing live site remains untouched.
