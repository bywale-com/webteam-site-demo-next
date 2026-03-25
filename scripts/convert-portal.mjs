import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portalPath = path.resolve(__dirname, '../../webteam_site_demo/portal.html');
const outPath = path.resolve(__dirname, '../components/PortalBody.jsx');

let html = fs.readFileSync(portalPath, 'utf8');
const bodyStart = html.indexOf('<body>');
if (bodyStart === -1) throw new Error('No <body> in portal.html');
const start = html.indexOf('\n', bodyStart) + 1;
const end = html.indexOf('<!-- AGENT SHELL -->');
if (end === -1) throw new Error('No AGENT SHELL marker in portal.html');

let chunk = html.slice(start, end).trim();

chunk = chunk.replace(/src="\.\//g, 'src="/');
chunk = chunk.replace(/href="\.\//g, 'href="/');

chunk = chunk.replace(/\sclass=/g, ' className=');

chunk = chunk.replace(/<!--([\s\S]*?)-->/g, (_, inner) => {
  const safe = inner.replace(/\*\//g, '*\\/');
  return `{/*${safe}*/}`;
});

chunk = chunk.replace(/\bplaysinline\b/g, 'playsInline');
chunk = chunk.replace(/\bautoplay\b/g, 'autoPlay');
chunk = chunk.replace(/\bcrossorigin\b/g, 'crossOrigin');
chunk = chunk.replace(/\stabindex=/g, ' tabIndex=');

chunk = chunk.replace(/<br>/gi, '<br />');

chunk = chunk.replace(/\sstroke-width=/g, ' strokeWidth=');
chunk = chunk.replace(/\sstroke-linecap=/g, ' strokeLinecap=');
chunk = chunk.replace(/\sstroke-linejoin=/g, ' strokeLinejoin=');
chunk = chunk.replace(/\sfill-rule=/g, ' fillRule=');
chunk = chunk.replace(/\sclip-rule=/g, ' clipRule=');
chunk = chunk.replace(/\sstroke-miterlimit=/g, ' strokeMiterlimit=');

chunk = chunk.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');
chunk = chunk.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
chunk = chunk.replace(/<path([^>]*?)(?<!\/)>/g, '<path$1 />');
chunk = chunk.replace(/<line([^>]*?)(?<!\/)>/g, '<line$1 />');

const body = chunk
  .split('\n')
  .map((l) => `      ${l}`)
  .join('\n');

const out = `export default function PortalBody() {
  return (
    <>
${body}
    </>
  );
}
`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, out, 'utf8');
console.log('Wrote', outPath);
