import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';
import { execSync } from 'child_process';
import { createServer } from 'http';
import handler from 'serve-handler';

// Step 1: Normal vite build
console.log('Building...');
execSync('npx vite build', { stdio: 'inherit' });

const routes = ['/', '/dalal', '/contact'];
const outDir = resolve('dist');

// Step 2: Serve dist and pre-render each route
const server = createServer((req, res) => handler(req, res, { public: outDir, rewrites: [{ source: '**', destination: '/index.html' }] }));
await new Promise(r => server.listen(3456, r));
console.log('Serving dist on :3456');

const browser = await chromium.launch({
  headless: true,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
});

for (const route of routes) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:3456${route}`, { waitUntil: 'networkidle', timeout: 15000 });
  await page.waitForTimeout(1000);
  const html = await page.content();

  const filePath = route === '/'
    ? resolve(outDir, 'index.html')
    : resolve(outDir, route.slice(1), 'index.html');

  if (route !== '/') {
    mkdirSync(resolve(outDir, route.slice(1)), { recursive: true });
  }

  writeFileSync(filePath, html);
  console.log(`Pre-rendered: ${route} (${html.length} bytes)`);
  await page.close();
}

server.close();
await browser.close();
console.log('Done.');
