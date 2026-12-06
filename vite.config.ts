import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    port: 2077, 
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
