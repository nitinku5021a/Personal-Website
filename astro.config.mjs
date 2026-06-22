import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://nitinku5021a.github.io',
  output: 'static',
  integrations: [tailwind()],
});
