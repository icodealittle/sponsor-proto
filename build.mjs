// Builds dist/app.js + dist/app.css, and a single-file standalone.html you can open anywhere.
// Usage: node build.mjs            (one-off build)
//        node build.mjs --serve    (dev server with rebuilds at http://localhost:5173)
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

const opts = {
  entryPoints: ['src/main.ts'],
  bundle: true,
  outdir: 'dist',
  entryNames: 'app',
  format: 'esm',
  target: 'es2020',
  sourcemap: true,
  logLevel: 'info',
};

if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context(opts);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: '.', port: 5173 });
  console.log(`Dev server: http://localhost:${port}`);
} else {
  await esbuild.build({ ...opts, minify: true });
  const js = readFileSync('dist/app.js', 'utf8').replace(/\/\/# sourceMappingURL=.*$/m, '');
  const css = readFileSync('dist/app.css', 'utf8').replace(/\/\*# sourceMappingURL=.*\*\//, '');
  const page = readFileSync('index.html', 'utf8')
    .replace('<link rel="stylesheet" href="./dist/app.css" />', `<style>${css}</style>`)
    .replace('<script type="module" src="./dist/app.js"></script>', () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`);
  writeFileSync('dist/standalone.html', page);
  console.log('Wrote dist/standalone.html');
}
