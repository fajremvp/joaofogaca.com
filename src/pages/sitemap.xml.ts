import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const staticPaths = [
  '/pt', '/en',
  '/pt/cv', '/en/cv',
  '/pt/consultorias', '/en/consulting',
  '/pt/blog', '/en/blog',
  '/pt/doacoes', '/en/donations',
  '/pt/keys', '/en/keys',
];

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Configure site in astro.config.mjs');

  const posts = await getCollection('blog');
  const articlePaths = posts.map((post) => {
    const [lang, slug, ...extra] = post.id.split('/');
    if ((lang !== 'pt' && lang !== 'en') || !slug || extra.length) {
      throw new Error(`Invalid blog path: ${post.id}`);
    }
    return `/${lang}/blog/${slug}`;
  });

  const urls = [...new Set([...staticPaths, ...articlePaths])].sort();
  const entries = urls.map((path) =>
    `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`
  );

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
