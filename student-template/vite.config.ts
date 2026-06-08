import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps built asset URLs relative, so the site works under any
// GitHub Pages project path (e.g. https://<user>.github.io/<repo>/) without
// having to hardcode the repo name. Combined with HashRouter (see src/main.tsx)
// this means GitHub Pages needs no server-side SPA redirect/404 trick.
export default defineConfig({
  base: './',
  plugins: [react()],
});
