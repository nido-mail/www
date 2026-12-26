import type { APIRoute } from 'astro';
import { langs } from '../i18n';

// Read from the folder, so a new page can't be forgotten
const pages = Object.keys(import.meta.glob('./*/*.astro'))
  .map((file) => file.split('/').pop()!.replace('.astro', ''))
  .filter((page) => page !== '404')
  .map((page) => (page === 'index' ? '' : `${page}/`));

export const GET: APIRoute = ({ site }) => {
  const urls = langs.flatMap((lang) => pages.map((page) => `  <url><loc>${new URL(`/${lang}/${page}`, site)}</loc></url>`));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
