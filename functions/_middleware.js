import { securityHeaders } from '../src/lib/security-headers.js';

// Prefer Markdown only when it is explicitly requested and at least as
// acceptable as HTML. Browsers and generic */* clients keep receiving HTML.
export function prefersMarkdown(accept) {
  if (!accept) return false;
  const ranges = accept.split(',').map((part) => {
    const [type, ...params] = part.trim().toLowerCase().split(';');
    const q = params.find((p) => /^\s*q\s*=/.test(p));
    const raw = q?.split('=')[1]?.trim();
    const quality = raw === undefined ? 1 :
      /^(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/.test(raw) ? Number(raw) : 0;
    return { type: type.trim(), quality };
  });
  const quality = (types) => {
    for (const type of types) {
      const matches = ranges.filter((range) => range.type === type);
      if (matches.length) return Math.max(...matches.map((range) => range.quality));
    }
    return 0;
  };
  const markdown = quality(['text/markdown']);
  return markdown > 0 && markdown >= quality(['text/html', 'text/*', '*/*']);
}

function varyAccept(headers) {
  const values = (headers.get('Vary') || '').split(',').map((v) => v.trim()).filter(Boolean);
  if (!values.some((v) => v === '*' || v.toLowerCase() === 'accept')) values.push('Accept');
  headers.set('Vary', values.join(', '));
}

function pageHeaders(headers, path, status) {
  for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value);
  varyAccept(headers);
  // Cloudflare's cache must not mix HTML and Markdown for the same URL.
  headers.set('Cache-Control', 'no-store');
  const lang = path.match(/^\/(pt|en)(?:\/|$)/)?.[1];
  if (status === 404) {
    headers.set('X-Robots-Tag', 'noindex');
  } else if (lang) {
    headers.append('Link', `</markdown${path}.md>; rel="alternate"; type="text/markdown", </${lang}/rss.xml>; rel="alternate"; type="application/rss+xml"`);
  }
}

export async function onRequest({ request, env, next }) {
  const response = await next();
  if (request.method !== 'GET' && request.method !== 'HEAD') return response;
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, '').replace(/\.html$/, '');
  const localized = /^\/(pt|en)(?:\/[a-z0-9-]+)*$/.test(path);
  const missing = response.status === 404;
  const html = /^text\/html(?:;|$)/i.test(response.headers.get('Content-Type') || '');

  // Never negotiate redirects, XML, keys, images, or other resources.
  if (!missing && (!localized || (!html && response.status !== 304) ||
      ![200, 206, 304].includes(response.status))) return response;

  if (prefersMarkdown(request.headers.get('Accept'))) {
    const asset = new URL(missing ? '/markdown/404.md' : `/markdown${path}.md`, url);
    const markdown = await env.ASSETS.fetch(new Request(asset, { method: request.method }));
    if (markdown.ok && /^text\/markdown(?:;|$)/i.test(markdown.headers.get('Content-Type') || '')) {
      // The direct .md asset is noindex; the negotiated canonical page isn't.
      const headers = new Headers({ 'Content-Type': 'text/markdown; charset=utf-8' });
      pageHeaders(headers, path, missing ? 404 : 200);
      return new Response(request.method === 'HEAD' ? null : markdown.body, {
        status: missing ? 404 : 200,
        headers,
      });
    }
  }

  const headers = new Headers(response.headers);
  pageHeaders(headers, path, response.status);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
