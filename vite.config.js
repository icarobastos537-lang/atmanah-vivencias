import { defineConfig } from 'vite';
import tailwind from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  base: './',
  plugins: [tailwind()],
  build: {
    rollupOptions: {
      // Home + página de teste isolada (/teste-galeria/), fora do menu.
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        testeGaleria: path.resolve(import.meta.dirname, 'teste-galeria/index.html'),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
});
