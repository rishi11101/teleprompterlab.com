// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://teleprompterlab.com',

  // Cloudflare Pages serves directory routes (about/index.html) at the
  // trailing-slash URL and 308-redirects the non-slash version to it. We align
  // everything — canonical, sitemap, internal links — to trailing slashes so
  // the served URL, canonical tag, and sitemap all agree (no redirect hops).
  trailingSlash: 'always',

  // Self-hosted fonts: Astro downloads Geist at build time, serves the .woff2
  // from our own domain (no runtime request to Google), and generates optimized
  // metric-matched fallbacks to minimize layout shift (CLS). Weights match usage:
  // sans 400/500/600, mono 400/500.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: [400, 500, 600],
      styles: ['normal'],
      fallbacks: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      weights: [400, 500],
      styles: ['normal'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});