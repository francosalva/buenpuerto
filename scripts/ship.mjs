import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(root, 'sites/demo-barberia-norte');

function run(command, cwd = root) {
  console.log(`\n> ${command}`);
  execSync(command, { stdio: 'inherit', cwd });
}

try {
  run('npm run contrast');
  run('npm run build');
  run('npm run qa');
  // Paso 5: acá se suman Playwright, axe y Lighthouse.
  run(
    'npx wrangler pages deploy ./dist --project-name demo-barberia-norte --branch main --commit-dirty=true',
    site,
  );
} catch {
  console.error('\n✖ Deploy cancelado: un chequeo falló. Nada se publicó.');
  process.exit(1);
}
