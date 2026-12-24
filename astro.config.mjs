import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  redirects: { '/': '/en/' },
  // Scripts and styles stay in their own files, so a strict CSP needs no exceptions for them
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
