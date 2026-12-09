// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const distDir = fileURLToPath(new URL('./dist', import.meta.url));
const NOINDEX_REGEX = /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i;

// https://astro.build/config
export default defineConfig({
  site: 'https://selfhostdeck.com',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter(page) {
        const { pathname } = new URL(page);
        if (
          !pathname.startsWith('/alternativas/') &&
          !pathname.startsWith('/en/alternatives/')
        ) {
          return true;
        }

        const cleanPath = pathname.replace(/^\/|\/$/g, '');
        const htmlCandidates = [
          path.join(distDir, cleanPath, 'index.html'),
          path.join(distDir, `${cleanPath}.html`),
        ];

        for (const htmlPath of htmlCandidates) {
          if (fs.existsSync(htmlPath)) {
            const html = fs.readFileSync(htmlPath, 'utf-8');
            return !NOINDEX_REGEX.test(html);
          }
        }

        return true;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false, // Mantiene el español en '/' y crea el inglés bajo '/en/'
    },
  },
});