import { rename } from 'node:fs/promises';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Cloudflare answers with the nearest 404.html: Spanish under /es/, English everywhere else
const notFoundPages = {
  name: 'not-found-pages',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('404.html', dir));
      await rename(new URL('es/404/index.html', dir), new URL('es/404.html', dir));
    },
  },
};

export default defineConfig({
  // Public address: canonical links, the sitemap and link previews are built from it
  site: 'https://nido-mail.app',
  trailingSlash: 'always',
  // For the dev server; once published, public/_redirects does it
  redirects: { '/': '/en/' },
  integrations: [notFoundPages],
  // Scripts and styles stay in their own files, so a strict CSP needs no exceptions for them
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
