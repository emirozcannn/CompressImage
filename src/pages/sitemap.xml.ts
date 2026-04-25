import type { APIRoute } from 'astro';
import { SITE_PATHS, toAbsoluteUrl } from '../config/site';

export const GET: APIRoute = () => {
  const urls = SITE_PATHS.map((path) => {
    const priority = path === '/' ? '1.0' : '0.9';
    return [
      '  <url>',
      `    <loc>${toAbsoluteUrl(path)}</loc>`,
      '    <changefreq>monthly</changefreq>',
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
