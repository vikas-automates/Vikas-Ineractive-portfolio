import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages can't send security headers, so the production build gets a
// Content-Security-Policy meta tag instead. It is build-only because the dev
// server injects inline scripts for hot reload, which this policy would block.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const cspMeta = (): Plugin => ({
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
      injectTo: 'head-prepend',
    },
  ],
});

// This is a static site: no secrets or API keys belong in the client bundle.
// Anything injected here ships publicly to every visitor's browser.
export default defineConfig({
  // Relative base so the build works whether it's served from the
  // domain root or a GitHub Pages project subpath.
  base: './',
  server: {
    port: 3000,
    // Dev server stays on localhost; exposing it on the network is how
    // the Vite dev-server advisories become exploitable.
    host: 'localhost',
  },
  plugins: [react(), cspMeta()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Split heavy vendor code so repeat visits reuse cached chunks.
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
});
