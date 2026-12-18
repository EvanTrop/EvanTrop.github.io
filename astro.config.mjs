import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Automatically resolves base path for GitHub Pages:
// - If repo is EvanTrop.github.io (or custom domain / local dev): base = '/'
// - If deployed from a project repo like EvanTrop/personal-website: base = '/personal-website'
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isProjectPages =
  Boolean(process.env.GITHUB_ACTIONS) &&
  Boolean(repoName) &&
  !repoName.endsWith('.github.io');

export default defineConfig({
  site: 'https://evantrop.github.io',
  base: isProjectPages ? `/${repoName}` : '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
