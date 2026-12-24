import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import rss from '@astrojs/rss';

export function getStaticPaths() {
  return [
    { params: { lang: 'pt' } },
    { params: { lang: 'en' } },
  ];
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang;
  if (!site) throw new Error('Configure site in astro.config.mjs');
  if (lang !== 'pt' && lang !== 'en') {
    throw new Error(`Invalid RSS language: ${lang}`);
  }

  const posts = await getCollection('blog', (post) =>
    post.id.startsWith(`${lang}/`)
  );

  posts.sort((a, b) =>
    b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id)
  );

  const items = await Promise.all(posts.map(async (post) => {
    const [, slug, ...extra] = post.id.split('/');
    if (!slug || extra.length) throw new Error(`Invalid blog path: ${post.id}`);

    const { headings } = await render(post);
    const title = headings.find((heading) => heading.depth === 1)?.text;
    if (!title) throw new Error(`Article without H1: ${post.id}`);

    return {
      title,
      pubDate: new Date(`${post.data.date}T00:00:00-03:00`),
      link: new URL(`/${lang}/blog/${slug}`, site).href,
    };
  }));

  return rss({
    title: 'João Fogaça',
    description: lang === 'pt' ? 'Artigos e reflexões.' : 'Articles and reflections.',
    site: new URL(`/${lang}/blog`, site),
    trailingSlash: false,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      `<language>${lang === 'pt' ? 'pt-BR' : 'en'}</language>`,
      `<atom:link href="${new URL(`/${lang}/rss.xml`, site).href}" rel="self" type="application/rss+xml" />`,
    ].join(''),
    items,
  });
};
