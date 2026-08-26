import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

// Static multi-page site: every issue and listing page is its own HTML entry.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        info: resolve(root, 'info.html'),
        archive: resolve(root, 'archive.html'),
        archiveIndex: resolve(root, 'archive/index.html'),
        issue14: resolve(root, 'archive/14/index.html'),
        issue15: resolve(root, 'archive/15/index.html'),
      },
    },
  },
});
