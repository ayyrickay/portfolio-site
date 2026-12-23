import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://rickyholtz.com',
  trailingSlash: 'always',
  integrations: [mdx()],
});
