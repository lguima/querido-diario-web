// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from "@tailwindcss/vite";
import { loadEnv } from 'vite';
import { defineConfig, fontProviders } from 'astro/config';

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
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
