import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// `site` ist die EINZIGE Quelle für Canonical-/OG-/JSON-LD-/Sitemap-URLs:
// alle Seiten lesen sie über `Astro.site`. In der IONOS-CI wird SITE_URL auf
// den Platzhalter `https://IONOS_DEPLOY_NOW_SITE_URL` gesetzt, den der
// Deploy-Schritt pro Branch durch die echte URL ersetzt (www… für master,
// dev.urologie-wor.de für dev). Lokal (kein SITE_URL) → Produktions-Domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.urologie-wor.de',
  // 301-Redirects (Kontakt-/Sprechzeiten-IA 2026-06-02): zusammengeführte
  // Seiten leiten auf ihre Nachfolger. Statischer Build → Astro erzeugt je
  // Quelle eine Meta-Refresh-Redirect-Seite mit Canonical aufs Ziel.
  redirects: {
    '/kontaktdaten-wolfratshausen/': '/kontakt/',
    '/urologie-starnberg/': '/stationaere-eingriffe/#anfahrt',
  },
  integrations: [
    tailwind(),
    // Interne Demo- + Archiv-Seiten aus der Sitemap ausschließen (zusätzlich
    // per <meta robots=noindex> auf den Seiten selbst abgesichert).
    sitemap({
      filter: (page) =>
        !page.includes('/komponenten-demo') &&
        !page.includes('/landing_page_old'),
    }),
  ],
  build: {
    inlineStylesheets: 'always', // CSS inline: vermeidet render-blocking HTTP-Roundtrip für externe CSS-Datei
  },
  vite: {
    build: {
      assetsInlineLimit: 8192,
    },
  },
});
