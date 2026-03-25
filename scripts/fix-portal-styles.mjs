import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.resolve(__dirname, '../components/PortalBody.jsx');
let s = fs.readFileSync(file, 'utf8');

function cssToJsxObject(css) {
  const parts = css.split(';').map((p) => p.trim()).filter(Boolean);
  const pairs = [];
  for (const p of parts) {
    const idx = p.indexOf(':');
    if (idx === -1) continue;
    const rawKey = p.slice(0, idx).trim();
    const val = p.slice(idx + 1).trim();
    const key = rawKey.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const escaped = val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    pairs.push(`${key}: '${escaped}'`);
  }
  return `{{ ${pairs.join(', ')} }}`;
}

s = s.replace(/style="([^"]*)"/g, (_, css) => `style=${cssToJsxObject(css)}`);
fs.writeFileSync(file, s, 'utf8');
console.log('Fixed inline styles in', file);
