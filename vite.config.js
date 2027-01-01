import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'));

// The browser's own chrome takes its colour from a meta tag that cannot read a
// custom property, so the build copies the value out of the token block.
const themeColor = readFileSync('./src/styles/index.css', 'utf8').match(
  /--bark-950:\s*([^;]+);/,
)[1];
const tokenColor = {
  name: 'token-colour',
  transformIndexHtml: (html) => html.replace('%THEME_COLOR%', themeColor),
};

// React and the router ship as their own chunk, so a returning visitor keeps
// them cached across a deploy.
const VENDOR = /node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//;

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tokenColor],
  define: {
    __BUILD_VERSION__: JSON.stringify(version),
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  server: { port: 5199, strictPort: true },
  build: {
    // Chrome 79 cannot parse optional chaining or ?? and refuses the whole module,
    // which leaves the page unhydrated, so the compiler lowers them.
    target: 'es2019',
    rollupOptions: isSsrBuild
      ? {}
      : { output: { manualChunks: (id) => (VENDOR.test(id) ? 'vendor' : undefined) } },
  },
}));
