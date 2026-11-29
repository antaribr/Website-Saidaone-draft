import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the built site run from any folder or sub-path (GitHub Pages, Netlify, a USB stick behind a server).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2022', cssMinify: true, assetsInlineLimit: 0 },
});
