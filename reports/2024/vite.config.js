import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Classic bundle runs in an opaque-origin sandbox without granting portal access.
export default defineConfig({
  base: './',
  css: { postcss: { plugins: [] } },
  plugins: [react(), {
    name: 'sandbox-classic-script',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(/type="module"/g, 'defer').replace(/ crossorigin/g, '');
    },
  }],
  build: {
    sourcemap: false,
    modulePreload: false,
    assetsInlineLimit: 2000000,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
});
