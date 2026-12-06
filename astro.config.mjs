// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from "@tailwindcss/vite";
import { loadEnv } from 'vite';
import { defineConfig } from 'astro/config';

const { WEBSITE_URL } = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), "");

export default defineConfig({
	site: WEBSITE_URL ?? "https://queridodiario.ok.org.br",
  vite: {
    plugins: [tailwindcss()],
  },
	integrations: [mdx(), sitemap()],
  i18n: {
    locales: ["es", "en", "pt-br"],
    defaultLocale: "pt-br",
    /* fallback: {
      es: "pt-br",
      en: "pt-br",
    }, */
    routing: {
      prefixDefaultLocale: false,
      // fallbackType: "rewrite"
    }
  },
});
