import type { APIRoute } from 'astro';

// Dynamisches robots.txt: löst die bisherige statische public/robots.txt ab,
// damit Dev/Staging NICHT gecrawlt wird. Produktion erlaubt alles + nennt die
// Sitemap (URL aus astro.config `site` → env-abhängig). DEPLOY_ENV setzt die
// CI je Branch (master=production, sonst staging); lokal Default production.
export const GET: APIRoute = ({ site }) => {
  const isProd = (process.env.DEPLOY_ENV ?? 'production') === 'production';
  const base = (site?.href ?? 'https://www.urologie-wor.de/').replace(/\/$/, '');

  const body = isProd
    ? `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
