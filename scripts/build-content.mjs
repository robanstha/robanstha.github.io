import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'content/portfolio.yaml');
const publicDir = resolve(root, 'public/content');
const jsonTarget = resolve(publicDir, 'portfolio.json');
const yamlTarget = resolve(publicDir, 'portfolio.yaml');

const raw = readFileSync(source, 'utf8');
const data = load(raw);

if (!data || typeof data !== 'object') {
  throw new Error('content/portfolio.yaml did not parse into an object.');
}

const measurementId = (process.env.GA_MEASUREMENT_ID || '').trim();
data.site ??= {};
data.site.analytics ??= { provider: 'google', trackLocal: false };
data.site.analytics.measurementId = measurementId;

mkdirSync(publicDir, { recursive: true });
writeFileSync(jsonTarget, `${JSON.stringify(data, null, 2)}\n`);
copyFileSync(source, yamlTarget);

console.log(`Wrote ${jsonTarget}`);
