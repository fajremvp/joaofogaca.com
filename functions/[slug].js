import { securityHeaders } from '../src/lib/security-headers.js';
import { preferredLanguage } from './index.js';

const routes = {
  cv: {
    pt: 'cv',
    en: 'cv',
  },
  blog: {
    pt: 'blog',
    en: 'blog',
  },
  consultorias: '/pt/consultorias',
  consulting: '/en/consulting',
  doacoes: '/pt/doacoes',
  donations: '/en/donations',
  keys: {
    pt: 'keys',
    en: 'keys',
  },
};

export function onRequest({ request, params, next }) {
  if (!Object.hasOwn(routes, params.slug)) {
    return next();
  }

  const destination = routes[params.slug];
  const fixed = typeof destination === 'string';
  const target = new URL(request.url);

  if (fixed) {
    target.pathname = destination;
  } else {
    const locale = preferredLanguage(
      request.headers.get('Accept-Language')
    );

    target.pathname = `/${locale}/${destination[locale]}`;
  }

  return new Response(null, {
    status: 302,
    headers: {
      ...securityHeaders,
      Location: target.pathname + target.search,
      'Cache-Control': 'no-store',
      ...(!fixed ? { Vary: 'Accept-Language' } : {}),
    },
  });
}
