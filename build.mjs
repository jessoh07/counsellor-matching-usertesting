// Builds the three standalone participant files from src/. Run: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(root, 'src', f), 'utf8');
const tpl = read('page.html'), css = read('styles.css'), data = read('data.js'), app = read('app.js');
for (const v of ['a', 'b', 'c']) {
  const html = tpl.replace('/*__CSS__*/', () => css).replace('/*__DATA__*/', () => data).replace('/*__APP__*/', () => app).replace('/*__V__*/', v);
  writeFileSync(join(root, `version-${v}.html`), html);
  console.log(`version-${v}.html`, html.length, 'bytes');
}
writeFileSync(join(root, 'index.html'), readFileSync(join(root, 'version-a.html'), 'utf8'));
console.log('index.html (instant matching, variant A)');
