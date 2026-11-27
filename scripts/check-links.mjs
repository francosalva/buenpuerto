import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LinkChecker } from 'linkinator';
import { serveDist } from './lib/serve-dist.mjs';

const root = 'sites/demo-barberia-norte/dist';
const PORT = Number(process.env.QA_PORT ?? 4322);

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/**
 * Linkinator no valida anclas (#seccion). Un `#turnos` que apunta a una sección
 * inexistente es un link roto igual, así que se revisa aparte contra los `id`.
 */
function checkFragments() {
  const broken = [];
  const files = walk(root).filter((file) => file.endsWith('.html'));

  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);

    for (const anchor of anchors) {
      if (!ids.has(anchor)) broken.push(`${file}: #${anchor}`);
    }
  }

  return { broken, files: files.length };
}

const fragments = checkFragments();

const site = await serveDist(root, PORT);
const checker = new LinkChecker();
const result = await checker.check({
  path: site.url,
  recurse: true,
  // Los enlaces externos (WhatsApp, Unsplash) quedan para el checklist humano:
  // acá solo se verifica que no haya links internos rotos.
  linksToSkip: [/^https:\/\//],
});
await site.close();

const brokenHttp = result.links.filter((link) => link.state === 'BROKEN');

if (brokenHttp.length > 0 || fragments.broken.length > 0) {
  if (brokenHttp.length > 0) {
    console.error(`✖ ${brokenHttp.length} enlace(s) roto(s):`);
    for (const link of brokenHttp) console.error(`  ${link.status} ${link.url} (en ${link.parent})`);
  }
  if (fragments.broken.length > 0) {
    console.error(`✖ ${fragments.broken.length} ancla(s) sin destino:`);
    for (const item of fragments.broken) console.error(`  ${item}`);
  }
  process.exit(1);
}

const checked = result.links.filter((link) => link.state === 'OK').length;
console.log(`✔ ${checked} enlaces internos OK · ${fragments.files} páginas sin anclas rotas.`);
