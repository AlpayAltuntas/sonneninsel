// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages preview (set by the deploy workflow): served at /sonneninsel/.
const PAGES = process.env.DEPLOY_TARGET === 'github-pages';
// TODO(client): replace with the final domain once registered.
const SITE = PAGES ? 'https://alpayaltuntas.github.io' : 'https://sonneninsel-hamburg.de';

export default defineConfig({
  site: SITE,
  base: PAGES ? '/sonneninsel' : '/',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'de',
        locales: { de: 'de', en: 'en', tr: 'tr', ar: 'ar', fr: 'fr', es: 'es', pt: 'pt' },
      },
    }),
  ],
  i18n: {
    locales: ['de', 'en', 'tr', 'ar', 'fr', 'es', 'pt'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: false },
  },
});
