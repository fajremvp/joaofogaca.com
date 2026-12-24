import { defineConfig } from 'astro/config';
import agentContent from './scripts/agent-content.mjs';

export default defineConfig({
  site: 'https://joaofogaca.com',
  output: 'static',
  integrations: [agentContent()],
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  vite: {
    build: {
      cssMinify: false,
    },
  },
});
