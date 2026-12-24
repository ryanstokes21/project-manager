import { defineConfig } from 'vite';
import { readFileSync, existsSync } from 'node:fs';

const hasCerts =
  existsSync('./certs/key.pem') && existsSync('./certs/cert.pem');

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true,
    https: hasCerts
      ? {
          key: readFileSync('./certs/key.pem'),
          cert: readFileSync('./certs/cert.pem'),
        }
      : undefined,
  },
});
