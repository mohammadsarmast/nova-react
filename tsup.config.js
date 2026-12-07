import { defineConfig } from 'tsup';
import { copyFileSync, mkdirSync } from 'fs';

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

export default defineConfig([
  {
    ...shared,
    entry: ['src/autocomplete/index.js'],
    outDir: 'dist/autocomplete',
    onSuccess() {
      copyFileSync('src/autocomplete/styles/autocomplete.css', 'dist/autocomplete/index.css');
      copyTypes('autocomplete');
    },
  },
  {
    ...shared,
    entry: ['src/button/index.js'],
    outDir: 'dist/button',
    onSuccess() {
      copyFileSync('src/button/styles/button.css', 'dist/button/index.css');
      copyTypes('button');
    },
  },
  {
    ...shared,
    entry: ['src/chart/index.js'],
    outDir: 'dist/chart',
    onSuccess() {
      copyFileSync('src/chart/styles/chart.css', 'dist/chart/index.css');
      copyTypes('chart');
    },
  },
  {
    ...shared,
    entry: ['src/datatable/index.js'],
    outDir: 'dist/datatable',
    onSuccess() {
      copyFileSync('src/datatable/styles/datatable.css', 'dist/datatable/index.css');
      copyTypes('datatable');
    },
  },
  {
    ...shared,
    entry: ['src/workspace/index.js'],
    outDir: 'dist/workspace',
    onSuccess() {
      copyFileSync('src/workspace/styles/workspace.css', 'dist/workspace/index.css');
      copyTypes('workspace');
    },
  },
  {
    ...shared,
    entry: ['src/calendar/index.js'],
    outDir: 'dist/calendar',
    onSuccess() {
      copyFileSync('src/calendar/styles/calendar.css', 'dist/calendar/index.css');
      copyTypes('calendar');
    },
  },
  {
    ...shared,
    entry: ['src/cascadeselect/index.js'],
    outDir: 'dist/cascadeselect',
    onSuccess() {
      copyFileSync('src/cascadeselect/styles/cascadeselect.css', 'dist/cascadeselect/index.css');
      copyTypes('cascadeselect');
    },
  },
  {
    ...shared,
    entry: ['src/toast/index.js'],
    outDir: 'dist/toast',
    onSuccess() {
      copyFileSync('src/toast/styles/toast.css', 'dist/toast/index.css');
      copyTypes('toast');
    },
  },
]);
