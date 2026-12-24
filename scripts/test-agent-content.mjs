import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import domino from '@mixmark-io/domino';
import { onRequest, prefersMarkdown } from '../functions/_middleware.js';
import { onRequest as rootRedirect } from '../functions/index.js';
import { onRequest as shortcut } from '../functions/[slug].js';

const origin = 'https://joaofogaca.com';
const read = (path) => readFile(new URL('../dist/' + path, import.meta.url), 'utf8');
const sitemap = domino.createDocument(await read('sitemap.xml'));
const paths = Array.from(sitemap.querySelectorAll('url > loc'), (el) => new URL(el.textContent).pathname);
const llms = await read('llms.txt');
const routes = JSON.parse(await read('_routes.json'));

test('every sitemap page has a Markdown variant and an llms.txt entry', async () => {
  assert.ok(paths.includes('/pt') && paths.includes('/en'));
  assert.match(llms, /^# João Fogaça\n/);
  for (const path of paths) {
    const markdown = await read('markdown' + path + '.md');
    assert.ok(llms.includes(origin + '/markdown' + path + '.md'));
    assert.ok(markdown.includes(origin + path + ')'));
    assert.match(markdown, /^# /m);
    assert.doesNotMatch(markdown, /\]\(\/(?!\/)|<script\b|<svg\b/i);
  }
  for (const [path, section, address] of [
    ['/pt/consultorias', 'Como posso ajudar?', 'contato@joaofogaca.com'],
    ['/en/consulting', 'How can I help?', 'contact@joaofogaca.com'],
  ]) {
    const md = await read('markdown' + path + '.md');
    assert.ok(md.includes(section));
    assert.ok(md.includes('mailto:' + address));
    assert.match(md, /https:\/\/wa\.me\//);
    assert.equal((md.match(/^\s*-\s+### /gm) || []).length, 11);
  }
});

test('Accept header weights and explicit opt-in', () => {
  for (const [accept, expected] of [
    [null, false], ['*/*', false], ['text/*', false],
    ['text/html', false], ['text/markdown', true],
    ['TEXT/MARKDOWN', true], ['text/markdown;q=0', false],
    ['text/html;q=1,text/markdown;q=0.5', false],
    ['text/html;q=0.5,text/markdown;q=1', true],
    ['text/html,text/markdown', true], ['*/*,text/markdown;q=0.5', false],
    ['text/html;q=0,text/*;q=1,text/markdown;q=0.5', true],
  ]) assert.equal(prefersMarkdown(accept), expected, String(accept));
});

async function dispatch(path, accept, method = 'GET') {
  const request = new Request(origin + path, { method, headers: { Accept: accept } });
  const asset = async (req) => {
    const path = new URL(req.url).pathname;
    const exists = paths.includes(path);
    let body, status, type;
    if (path.startsWith('/markdown/')) {
      body = await read(path.slice(1));
      status = 200; type = 'text/markdown; charset=utf-8';
    } else {
      body = await read(exists ? path.slice(1) + '.html' : '404.html');
      status = exists ? 200 : 404; type = 'text/html; charset=utf-8';
    }
    return new Response(req.method === 'HEAD' ? null : body, {
      status, headers: { 'Content-Type': type, 'X-Robots-Tag': path.startsWith('/markdown/') ? 'noindex' : 'all' },
    });
  };
  return onRequest({ request, env: { ASSETS: { fetch: asset } }, next: () => asset(request) });
}

test('HTML and Markdown negotiated for every canonical page; HEAD, headers and 404', async () => {
  for (const path of paths) {
    for (const [accept, type] of [['text/html', 'text/html'], ['text/markdown', 'text/markdown']]) {
      const response = await dispatch(path, accept);
      assert.equal(response.status, 200);
      assert.ok(response.headers.get('Content-Type').startsWith(type));
      assert.match(response.headers.get('Vary'), /Accept/i);
      assert.equal(response.headers.get('Cache-Control'), 'no-store');
      assert.ok(response.headers.get('Content-Security-Policy'));
      assert.ok(response.headers.get('Link').includes('/markdown' + path + '.md'));
      assert.ok(response.headers.get('Link').includes('/' + path.split('/')[1] + '/rss.xml'));
      assert.notEqual(response.headers.get('X-Robots-Tag'), 'noindex');
      assert.ok((await response.text()).length > 0);
    }
  }
  const head = await dispatch('/pt', 'text/markdown', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  for (const [accept, type] of [['text/html', 'text/html'], ['text/markdown', 'text/markdown']]) {
    const response = await dispatch('/not-found', accept);
    assert.equal(response.status, 404);
    assert.ok(response.headers.get('Content-Type').startsWith(type));
    assert.equal(response.headers.get('X-Robots-Tag'), 'noindex');
    assert.match(await response.text(), /Página não encontrada/);
  }
});

test('shortcuts remain redirects and static files bypass Functions', async () => {
  const request = new Request(origin + '/', { headers: { 'Accept-Language': 'pt-BR', Accept: 'text/markdown' } });
  const response = await onRequest({ request, next: () => rootRedirect({ request }) });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('Location'), '/pt');
  assert.equal(response.headers.get('Vary'), 'Accept-Language');
  const keysRequest = new Request(origin + '/keys', { headers: { 'Accept-Language': 'en' } });
  const keys = shortcut({ request: keysRequest, params: { slug: 'keys' } });
  assert.equal(keys.headers.get('Location'), '/en/keys');
  assert.ok(!routes.exclude.includes('/keys/*'));
  for (const path of ['/pt/rss.xml', '/en/rss.xml', '/sitemap.xml', '/llms.txt', '/markdown/*', '/.well-known/*']) {
    assert.ok(routes.exclude.includes(path));
  }
});

test('RSS remains full-content and ProfilePage matches canonical metadata', async () => {
  for (const lang of ['pt', 'en']) {
    const rssXml = await read(lang + '/rss.xml');
    assert.match(rssXml, /<item>/);
    assert.match(rssXml, /<content:encoded>.*?&lt;p&gt;[\s\S]+?<\/content:encoded>/s);
    const html = domino.createDocument(await read(lang + '.html'));
    const profile = JSON.parse(html.querySelector('script[type="application/ld+json"]').textContent);
    assert.equal(profile['@type'], 'ProfilePage');
    assert.equal(profile.url, origin + '/' + lang);
    assert.equal(profile.mainEntity['@type'], 'Person');
    assert.equal(profile.description, html.querySelector('meta[name="description"]').getAttribute('content'));
  }
});
