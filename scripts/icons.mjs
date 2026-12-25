// Draws every <svg data-lucide="Name"> in the page from lucide-react, so the app
// itself needs neither React nor a bundler. Run "npm run icons" after changes.
import { readFileSync, writeFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as lucide from 'lucide-react';

const file = new URL('../renderer/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
let count = 0;

const result = html.replace(/<svg data-lucide="(\w+)" class="([^"]*)"( style="[^"]*")?[^>]*>[\s\S]*?<\/svg>/g, (_, name, className, style = '') => {
  const Icon = lucide[name];
  if (!Icon) {
    throw new Error(`lucide-react içinde "${name}" yok.`);
  }

  const markup = renderToStaticMarkup(createElement(Icon));
  const shapes = markup.slice(markup.indexOf('>') + 1, markup.lastIndexOf('</svg>'));
  count += 1;
  return `<svg data-lucide="${name}" class="${className}"${style} viewBox="0 0 24 24" aria-hidden="true">${shapes}</svg>`;
});

writeFileSync(file, result);
console.log(`${count} simge lucide-react ile çizildi.`);
