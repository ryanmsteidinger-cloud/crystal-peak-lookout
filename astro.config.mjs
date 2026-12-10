import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Root-domain defaults match the crystalpeaklookout.com launch setup.
// GitHub Pages sets SITE and BASE in .github/workflows/deploy.yml.
const site = process.env.SITE || 'https://crystalpeaklookout.com';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    layout: 'constrained',
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
