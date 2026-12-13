import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { readFileSync } from 'node:fs';

// Use a single source of truth for the age-gate CSS. Inline it into the
// HTML before any prerendered gate markup can be painted. The React import
// remains available during client-side navigation; no runtime CSS request
// is needed to display the initial gate.
function inlineAgeGateStyles() {
  return {
    name: 'inline-age-gate-styles',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const filename = resolve(context.filename);
        const isLocation = ['london', 'bournemouth', 'southampton', 'portsmouth']
          .some(city => filename === resolve(process.cwd(), 'dominatrix-' + city, 'index.html'));
        const isReact = filename === resolve(process.cwd(), 'index.html');
        if (!isLocation && !isReact) return html;

        const css = readFileSync(resolve(process.cwd(), isLocation
          ? 'public/location-age-gate.css'
          : 'src/components/ageWarning.css'), 'utf8');
        // Eliminate the separate request for the standalone location gate.
        const output = isLocation
          ? html.replace(/<link\b[^>]*href=["']\/location-age-gate\.css["'][^>]*>/i, '')
          : html;
        // Put critical gate rules before scripts and external CSS links.
        return output.replace(/<head\b[^>]*>/i, match =>
          match + '\n    <style id="tt-age-critical-css">\n' + css + '\n    </style>'
        );
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), inlineAgeGateStyles()],

  appType: 'spa',

  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),

        london: resolve(process.cwd(), 'dominatrix-london/index.html'),

        bournemouth: resolve(
          process.cwd(),
          'dominatrix-bournemouth/index.html'
        ),

        southampton: resolve(
          process.cwd(),
          'dominatrix-southampton/index.html'
        ),

        portsmouth: resolve(process.cwd(), 'dominatrix-portsmouth/index.html'),
      },
    },
  },
});
