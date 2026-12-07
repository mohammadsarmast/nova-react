import { defineConfig } from 'tsup';
import { copyFileSync, mkdirSync } from 'node:fs';

const components = [
  'autocomplete',
  'button',
  'chart',
  'datatable',
  'workspace',
  'calendar',
  'cascadeselect',
  'toast',
];

function copyTypes(name) {
  mkdirSync('dist/shared', { recursive: true });
  for (const file of ['types', 'theme-types']) {
    copyFileSync(`src/shared/${file}.d.ts`, `dist/shared/${file}.d.ts`);
  }
  copyFileSync(`src/${name}/index.d.ts`, `dist/${name}/index.d.ts`);
  copyFileSync(`src/${name}/index.d.ts`, `dist/${name}/index.d.cts`);
}

const shared = {
  format: ['esm', 'cjs'],
  dts: false,
  splitting: false,
  clean: true,
  sourcemap: true,
  external: ['react', 'react-dom', 'chart.js'],
  injectStyle: false,
  esbuildOptions(options) {
    options.banner = { js: '"use client";' };
    options.loader = { ...options.loader, '.jsx': 'jsx' };
    options.jsx = 'automatic';
  },
};

export default defineConfig(components.map((component) => ({
  ...shared,
  entry: [`src/${component}/index.js`],
  outDir: `dist/${component}`,
  onSuccess() {
    copyFileSync(`src/${component}/styles/${component}.css`, `dist/${component}/index.css`);
    copyTypes(component);
  },
})));
