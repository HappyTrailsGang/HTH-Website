import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import App from './src/App.jsx';
import DemoPage from './src/demo/DemoPage.jsx';
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './Placeholder-website',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./demo/index.html', import.meta.url)),
      ],
    },
  },
  plugins: [
    {
      name: 'render-site-pages',
      transformIndexHtml(html) {
        return html
          .replace('<!-- page content -->', () => renderToStaticMarkup(createElement(App)))
          .replace('<!-- demo content -->', () => renderToStaticMarkup(createElement(DemoPage)));
      },
    },
  ],
});
