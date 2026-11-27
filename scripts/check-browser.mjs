import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { serveDist } from './lib/serve-dist.mjs';

const PORT = Number(process.env.QA_PORT ?? 4323);

const viewports = [
  { name: 'móvil', width: 360, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'escritorio', width: 1440, height: 900 },
];

const site = await serveDist('sites/demo-barberia-norte/dist', PORT);
const browser = await chromium.launch();
const problems = [];

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();
  const consoleErrors = [];

  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  await page.goto(site.url, { waitUntil: 'networkidle' });

  // Recorre la página para que carguen las imágenes diferidas.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  const brokenImages = await page.$$eval('img', (imgs) =>
    imgs.filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc),
  );

  if (consoleErrors.length > 0) {
    problems.push(`${viewport.name}: ${consoleErrors.length} error(es) de consola → ${consoleErrors[0]}`);
  }
  if (overflow) problems.push(`${viewport.name}: scroll horizontal`);
  if (brokenImages.length > 0) {
    problems.push(`${viewport.name}: ${brokenImages.length} imagen(es) no cargaron`);
  }

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const blocking = axe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  if (blocking.length > 0) {
    problems.push(
      `${viewport.name}: ${blocking.length} violación(es) axe → ${blocking.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`,
    );
  }

  console.log(
    `· ${viewport.name} ${viewport.width}px: consola ${consoleErrors.length} · overflow ${overflow} · axe ${axe.violations.length} (${blocking.length} graves)`,
  );

  await page.close();
  await context.close();
}

await browser.close();
await site.close();

if (problems.length > 0) {
  console.error('\n✖ Problemas encontrados:');
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log('\n✔ 3 viewports sin errores de consola, sin scroll horizontal y sin violaciones graves de accesibilidad.');
