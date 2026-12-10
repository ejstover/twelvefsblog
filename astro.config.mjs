// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://twelvefs.com',
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !/^\/golfresults\/?$/.test(new URL(page).pathname) }),
  ],
  redirects: {
    '/blog/i-used-ai-to-rip-apart-my-company/': '/blog/i-used-ai-to-rip-apart-a-company/',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
