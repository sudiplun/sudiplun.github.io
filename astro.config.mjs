import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://sudiplun.github.io',
  integrations: [tailwind()],
  outDir: './dist',
});
