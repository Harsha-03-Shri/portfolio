import { defineConfig } from 'astro/config';

export default defineConfig({
  // Replace with the real domain once chosen.
  site: 'https://shriharsha.example',
  markdown: {
    // Mermaid blocks are left as plain code and turned into diagrams in the browser.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
