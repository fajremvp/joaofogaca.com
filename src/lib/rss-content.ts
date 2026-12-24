import sanitizeHtml from 'sanitize-html';

function absoluteUrl(value: string | undefined, articleUrl: string, protocols: string[]) {
  if (!value?.trim()) return undefined;

  try {
    const url = new URL(value, articleUrl);
    return protocols.includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** Keep editorial HTML, not the website's navigation, styles or interactive code. */
export function rssContent(html: string, articleUrl: string): string {
  const cleaned = sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      'img', 'figure', 'figcaption', 'del', 'kbd', 'samp', 'var', 'details', 'summary',
    ].filter((tag) => tag !== 'nav'),
    allowedAttributes: {
      a: ['href', 'title', 'lang', 'hreflang'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      ol: ['start', 'reversed'],
      li: ['value'],
      td: ['colspan', 'rowspan'],
      th: ['colspan', 'rowspan', 'scope'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesByTag: { img: ['http', 'https'] },
    allowProtocolRelative: false,
    nonTextTags: ['script', 'style', 'textarea', 'option', 'nav', 'iframe', 'object', 'svg', 'math', 'template'],
    transformTags: {
      a: (tagName, attribs) => {
        const href = absoluteUrl(attribs.href, articleUrl, ['http:', 'https:', 'mailto:', 'tel:']);
        if (href) attribs.href = href;
        else delete attribs.href;
        return { tagName, attribs };
      },
      img: (tagName, attribs) => {
        const src = absoluteUrl(attribs.src, articleUrl, ['http:', 'https:']);
        if (src) attribs.src = src;
        else delete attribs.src;
        return { tagName, attribs };
      },
    },
    exclusiveFilter: (frame) => frame.tag === 'img' && !frame.attribs.src,
  });

  // The existing Markdown pages separate the site navigation from the article with an HR.
  const startsWithNavigation = /^\s*<nav\b/i.test(html);
  return (startsWithNavigation ? cleaned.replace(/^\s*<hr\s*\/?\s*>\s*/i, '') : cleaned).trim();
}
