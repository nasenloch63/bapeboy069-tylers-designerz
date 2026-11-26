import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three-webgl';
          }
          if (id.includes('node_modules/lenis')) {
            return 'smooth-scroll';
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
