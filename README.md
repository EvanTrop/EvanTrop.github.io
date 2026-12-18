# Evan Trop — Personal Website

Source code for [evantrop.github.io](https://evantrop.github.io), built with [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/).

## Requirements

- Node.js 22+ (matches `.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev       # Start local dev server with hot reload
```

Verify the production build locally before pushing:

```bash
npm run build     # Compile static site into ./dist
npm run preview   # Serve ./dist locally
```

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Builds ./dist and deploys on push to main
├── public/
│   ├── images/headshot.jpg        # Profile photo
│   ├── images/og-card.png         # 1200×630 Open Graph / Twitter social preview
│   ├── favicon.svg                # ET monogram icon (+ favicon-32.png, apple-touch-icon.png)
├── src/
│   ├── components/
│   │   ├── CurrentWorkCard.astro  # Active research project cards
│   │   ├── ProjectGraphic.astro   # Custom SVG thumbnails & banners
│   │   └── PublicationCard.astro  # Publication rows + collapsible summaries
│   ├── data/
│   │   ├── profile.ts             # Bio, email, current work, future directions, timeline
│   │   ├── publications.ts        # Publications list, summaries, and external links
│   │   └── types.ts               # Shared SVG theme union type
│   ├── layouts/Layout.astro       # HTML shell, metadata, and Google Fonts
│   ├── pages/index.astro          # Main single-page layout and client interactions
│   └── styles/global.css          # Theme color tokens and utility classes
└── astro.config.mjs               # Static build & GitHub Pages base configuration
```

## Updating Content & Styling

- **Bio, current work, future directions, and timeline**: edit `src/data/profile.ts` (and the hero intro paragraph in `src/pages/index.astro`).
- **Email address**: stored split across `emailUser`, `emailDomain`, and `emailDisplay` in `src/data/profile.ts` so no raw address appears in static HTML; clicking the Email buttons assembles and copies the address in JavaScript.
- **Publications**: edit `src/data/publications.ts`. Each entry's `summary` is collapsed by default behind the `Summary` toggle.
- **Headshot**: replace `public/images/headshot.jpg`.
- **CV / Resume PDF**: place the file at `public/cv.pdf` and uncomment the `CV (PDF)` link in `src/data/profile.ts`.
- **Custom paper figures**: add an image under `public/images/` and set `image: 'images/your-figure.png'` on an entry in `src/data/publications.ts` to replace its default SVG thumbnail in `src/components/ProjectGraphic.astro`.
- **Colors & typography**: edit CSS custom properties under `@theme` in `src/styles/global.css`.
