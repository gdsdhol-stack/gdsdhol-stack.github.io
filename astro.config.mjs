import { defineConfig } from 'astro/config';

// Defaults directly to https://gdsdhol-stack.github.io/.
// Also overridden automatically by .github/workflows/deploy.yml if deployed
// under a project repo subpath.
const site = process.env.SITE_URL || 'https://gdsdhol-stack.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    format: 'directory',
  },
});
