import { fileURLToPath } from 'node:url';

export default function localNodeAdapter() {
  return {
    name: 'local-node-adapter',
    hooks: {
      'astro:config:done': ({ setAdapter }) => {
        setAdapter({
          name: 'local-node-adapter',
          serverEntrypoint: fileURLToPath(new URL('./server-entry.mjs', import.meta.url)),
          exports: ['default', 'handler'],
          supportedAstroFeatures: {
            serverOutput: 'stable',
            hybridOutput: 'stable',
            staticOutput: 'stable',
            i18nDomains: 'unsupported',
            envGetSecret: 'stable',
            sharpImageService: 'unsupported',
          },
        });
      },
    },
  };
}
