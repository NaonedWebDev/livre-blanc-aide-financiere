import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { renderDocument } from '../src/render.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

await fs.mkdir(dist, { recursive: true });
await fs.cp(path.join(root, 'src/assets'), path.join(dist, 'assets'), { recursive: true });
await fs.writeFile(path.join(dist, 'livre-blanc.html'), renderDocument(), 'utf8');

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.goto(`file://${path.join(dist, 'livre-blanc.html')}`, { waitUntil: 'networkidle0' });
await page.pdf({
  path: path.join(dist, 'livre-blanc.pdf'),
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0', right: '0', bottom: '0', left: '0' }
});
await browser.close();
console.log('PDF généré : dist/livre-blanc.pdf');
