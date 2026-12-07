import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const require = createRequire(import.meta.url);
let checked = 0;

for (const [subpath, entry] of Object.entries(manifest.exports)) {
  for (const [format, condition] of Object.entries(typeof entry === 'string' ? { css: entry } : entry)) {
    const target = typeof condition === 'string' ? condition : condition.default;
    if (typeof condition !== 'string') await access(new URL(condition.types, root));
    await access(new URL(target, root));
    if (format === 'css') continue;
    const module = format === 'require'
      ? require(fileURLToPath(new URL(target, root)))
      : await import(new URL(target, root).href);
    assert.ok(Object.keys(module).length > 0, `Empty ${format} export: ${subpath}`);
    const code = await readFile(new URL(target, root), 'utf8');
    assert.match(code, /^[\s]*["']use client["'];/, `Missing client directive: ${target}`);
    checked += 1;
  }
}

console.log(`Validated ${checked} ESM/CommonJS entry points and all exported stylesheets.`);
