import { defineConfig } from 'astro/config';
import { PUBLİC_SITE_URL } from './src/config/site.js';

export default defineConfig({
  site: PUBLİC_SITE_URL,
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
