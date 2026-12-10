import type { APIRoute } from 'astro';
import { absUrl } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://crystalpeaklookout.com');
  const allow = import.meta.env.BASE_URL || '/';
  const body = `User-agent: *\nAllow: ${allow}\n\nSitemap: ${absUrl(origin, '/sitemap-index.xml')}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
