// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Le site est publié sur GitHub Pages à l'adresse https://own-667ai.github.io/agentbazaar/
// `base` préfixe toutes les URL internes : utiliser `url()` de src/lib/url.ts pour les liens.
export default defineConfig({
  site: 'https://own-667ai.github.io',
  base: '/agentbazaar',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
