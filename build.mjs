#!/usr/bin/env node
// Static site generator: renders src/pages.mjs into docs/ (served by GitHub Pages).
//   node build.mjs                    -> build into ./docs
//   BASE_PATH=/mtw-ai/ node build.mjs -> base path used only by 404.html
import { mkdirSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPages, buildSearchIndex } from './src/pages.mjs';
import { renderDocument } from './src/layout.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'docs');
const basePath = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(join(root, 'src', 'assets', 'css'), join(out, 'assets', 'css'), { recursive: true });
cpSync(join(root, 'src', 'assets', 'js'), join(out, 'assets', 'js'), { recursive: true });
cpSync(join(root, 'src', 'static'), out, { recursive: true });
writeFileSync(join(out, '.nojekyll'), '');

const pages = buildPages();
for (const page of pages) {
  const dir = join(out, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderDocument(page));
}
writeFileSync(join(out, 'search-index.json'), JSON.stringify(buildSearchIndex(pages)));

// 404 page: GitHub Pages serves it at any depth, so URLs are made absolute from BASE_PATH.
{
  const html = renderDocument({
    path: '',
    title: 'Page not found',
    description: 'That page could not be found.',
    body: `<div class="wrap not-found"><div class="big">404</div><h1>Page not found</h1><p class="lede" style="margin:0 auto 1.5rem">The page you were looking for doesn’t exist or has moved.</p><a class="btn" href="${basePath}">Back to home</a></div>`,
  })
    .replace(/(href|src)="\.\/(?!")/g, `$1="${basePath}`)
    .replace(/(href|src)="(assets\/|favicon\.svg)/g, `$1="${basePath}$2`)
    .replace(/href="\.\/"/g, `href="${basePath}"`)
    .replace(/<title>[^<]*<\/title>/, '<title>Page not found — MTW AI</title>');
  writeFileSync(join(out, '404.html'), html);
}

console.log(`Built ${pages.length} pages + 404 into ${out}`);
