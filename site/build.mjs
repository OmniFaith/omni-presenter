import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

const shared = {
  bundle: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
};

const prerender = await build({
  ...shared,
  entryPoints: ['src/App.jsx'],
  platform: 'node',
  format: 'cjs',
  packages: 'external',
  loader: { '.css': 'empty' },
  write: false,
});

const serverModule = { exports: {} };
const loadApp = new Function('require', 'module', prerender.outputFiles[0].text);
loadApp(createRequire(import.meta.url), serverModule);
const page = renderToString(createElement(serverModule.exports.default));

await build({
  ...shared,
  entryPoints: { app: 'src/main.jsx' },
  format: 'esm',
  minify: true,
  splitting: true,
  chunkNames: 'chunks/[name]',
  outdir: 'assets',
});

const template = await readFile('src/template.html', 'utf8');
await writeFile('index.html', template.replace('<!-- APP -->', () => page));
