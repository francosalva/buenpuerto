import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'sites/demo-barberia-norte/dist';

// Textos que nunca deberían llegar a producción.
const patterns = [
  { name: 'lorem ipsum', re: /lorem\s+ipsum/i },
  { name: 'TODO', re: /\bTODO\b/ },
  { name: 'FIXME', re: /\bFIXME\b/ },
  { name: 'email de ejemplo', re: /ejemplo@/i },
  { name: 'texto de relleno', re: /texto de (ejemplo|relleno)/i },
  { name: 'placeholder', re: /\bplaceholder\b/i },
];

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root).filter((file) => file.endsWith('.html'));
const hits = [];

for (const file of files) {
  const content = readFileSync(file, 'utf8');
  for (const { name, re } of patterns) {
    const match = content.match(re);
    if (match) hits.push(`${file}: ${name} → "${match[0]}"`);
  }
}

if (hits.length > 0) {
  console.error('✖ Placeholders encontrados en el build:');
  for (const hit of hits) console.error(`  ${hit}`);
  process.exit(1);
}

console.log(`✔ Sin placeholders en ${files.length} archivos HTML.`);
