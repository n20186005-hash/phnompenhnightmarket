import type { APIRoute } from 'astro';
import { extraGuideSlugs } from '../i18n/extraGuides';
import { placeSlugs } from '../i18n/nearbyDirectory';
import { buildAlternates, languagesList } from '../i18n/ui';

const routes = ['', 'opening-hours', 'food', 'getting-there', ...extraGuideSlugs, 'phnom-penh-travel-map', 'nearby', ...placeSlugs.map((slug) => `nearby/${slug}`)];
const escape = (url: string) => url.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export const GET: APIRoute = () => {
  const entries = routes.flatMap((path) => {
    const urls = buildAlternates(path);
    const alternates = [
      ...languagesList.map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${escape(urls[lang])}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${escape(urls.xDefault)}"/>`,
    ].join('');
    return languagesList.map((lang) => `<url><loc>${escape(urls[lang])}</loc>${alternates}</url>`);
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
