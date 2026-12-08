import { defineConfig } from 'astro/config';
import localNodeAdapter from './src/adapter/local-node.mjs';

const isVercel = Boolean(process.env.VERCEL);
const adapter = isVercel
  ? (await import('@astrojs/vercel')).default()
  : localNodeAdapter();

export default defineConfig({
  output: 'server',
  adapter,
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop',
    },
  },
  security: {
    checkOrigin: false,
  },
  server: {
    host: '127.0.0.1',
    port: 4321,
  },
});
