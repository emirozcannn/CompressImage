import { defineConfig } from 'astro/config';
import { PUBLİC_SITE_URL } from './src/config/site.js';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: PUBLİC_SITE_URL,
  output: "hybrid",
  compressHTML: true,

  build: {
    inlineStylesheets: 'auto',
  },

  adapter: cloudflare()
});