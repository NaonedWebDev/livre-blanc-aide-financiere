import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderDocument } from '../src/render.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

await fs.mkdir(dist, { recursive: true });
await fs.cp(path.join(root, 'src/assets'), path.join(dist, 'assets'), { recursive: true });
await fs.writeFile(path.join(dist, 'livre-blanc.html'), renderDocument(), 'utf8');
console.log('HTML généré : dist/livre-blanc.html');
