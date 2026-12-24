import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import domino from '@mixmark-io/domino';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const turndown = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
turndown.use(gfm);

function absolute(value, base, schemes) {
  try {
    const url = new URL(value, base);
    if (schemes.includes(url.protocol)) return url.href;
  } catch {}
  return undefined;
}

function markdownLabel(value) {
  return value.replace(/\s+/g, ' ').trim().replace(/[\\\[\]]/g, '\\$&');
}

function convert(html, url) {
  const doc = domino.createDocument(html);
  const mains = doc.querySelectorAll('main');
  if (mains.length !== 1) throw new Error(`Expected one main element: ${url}`);
  const main = mains[0];

  // Consulting uses an accessible label on a heading with animated letters.
  for (const heading of Array.from(main.querySelectorAll('h1[aria-label], h2[aria-label], h3[aria-label]'))) {
    heading.textContent = heading.getAttribute('aria-label');
  }
  for (const node of Array.from(main.querySelectorAll('script, style, template, iframe, object, embed, svg, [aria-hidden="true"], [hidden], nav.page-nav + hr'))) {
    node.remove();
  }
  for (const node of Array.from(main.querySelectorAll('a[href], img[src]'))) {
    const attr = node.localName === 'a' ? 'href' : 'src';
    const schemes = attr === 'href' ? ['https:', 'http:', 'mailto:', 'tel:'] : ['https:', 'http:'];
    const value = absolute(node.getAttribute(attr), url, schemes);
    if (value) {
      // Parentheses and spaces in URLs must not break Markdown links.
      node.setAttribute(attr, value.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/\s/g, '%20'));
    } else if (attr === 'src') node.remove();
    else node.removeAttribute(attr);
  }
  for (const link of Array.from(main.querySelectorAll('.contact-actions > a'))) {
    const paragraph = doc.createElement('p');
    link.parentNode.replaceChild(paragraph, link);
    paragraph.appendChild(link);
  }

  const title = doc.querySelector('meta[property="og:title"]')?.getAttribute('content') ?? doc.title;
  const description = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const heading = main.querySelector('h1')?.textContent.trim();
  if (!heading || !title || !description) throw new Error(`Missing page metadata: ${url}`);
  const body = turndown.turndown(main.innerHTML).replace(/^ +$/gm, '').trim();
  const jsonLd = doc.querySelector('script[type="application/ld+json"]')?.textContent;
  const date = jsonLd ? JSON.parse(jsonLd).datePublished : undefined;
  const source = `[URL canônica / Canonical URL](${url})`;
  const metadata = date ? `\n\n${date}` : '';
  return {
    title: title.replace(/ - João Fogaça$/, ''),
    description,
    body: source + metadata + '\n\n' + body + '\n',
  };
}

export default function agentContent() {
  return {
    name: 'agent-content',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const sitemap = domino.createDocument(await readFile(join(root, 'sitemap.xml'), 'utf8'));
        const urls = Array.from(sitemap.querySelectorAll('url > loc'), (el) => el.textContent);
        if (!urls.length) throw new Error('Empty sitemap');
        const groups = { pt: [], en: [] };
        for (const url of urls) {
          const { pathname } = new URL(url);
          const match = pathname.match(/^\/(pt|en)(?:\/[a-z0-9-]+)*$/);
          if (!match) throw new Error(`Unexpected sitemap path: ${pathname}`);
          const html = await readFile(join(root, pathname.slice(1) + '.html'), 'utf8');
          const { title, description, body } = convert(html, url);
          const relative = `markdown${pathname}.md`;
          const destination = join(root, relative);
          await mkdir(dirname(destination), { recursive: true });
          await writeFile(destination, body);
          const markdownUrl = new URL('/' + relative, url).href;
          groups[match[1]].push(`- [${markdownLabel(title)}](${markdownUrl}): ${description.replace(/\s+/g, ' ').trim()}`);
        }

        const origin = new URL(urls[0]).origin;
        await writeFile(join(root, 'llms.txt'), [
          '# João Fogaça',
          '',
          '> Também conhecido na internet como Fajre. Also known online as Fajre.',
          '',
          'Site pessoal bilíngue / Bilingual personal website.',
          '',
          '## Português',
          '',
          ...groups.pt,
          '',
          '## English',
          '',
          ...groups.en,
          '',
          '## Optional',
          '',
          `- [RSS (PT)](${origin}/pt/rss.xml): Feed integral do blog.`,
          `- [RSS (EN)](${origin}/en/rss.xml): Full-content blog feed.`,
          `- [Sitemap](${origin}/sitemap.xml): URLs canônicas / Canonical URLs.`,
          '',
        ].join('\n'));
        await writeFile(join(root, 'markdown', '404.md'), [
          '# 404',
          '',
          'Página não encontrada / Page not found.',
          '',
          `[Voltar ao início / Return home](${origin}/)`,
          '',
        ].join('\n'));
        logger.info(`Generated llms.txt and ${urls.length} Markdown pages plus 404.`);
      },
    },
  };
}
