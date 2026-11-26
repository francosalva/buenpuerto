import { readFileSync } from 'node:fs';

const tokensPath = new URL('../packages/tokens/tokens.css', import.meta.url);
const css = readFileSync(tokensPath, 'utf8');

const colors = Object.fromEntries(
  [...css.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]),
);

const pairs = [
  ['ink', 'paper', 4.5],
  ['muted', 'paper', 4.5],
  ['muted', 'sand', 4.5],
  ['brass-deep', 'paper', 4.5],
  ['brass-deep', 'sand', 4.5],
  ['paper', 'brass-deep', 4.5],
  ['paper', 'ink', 4.5],
  ['paper', 'pine', 4.5],
  ['brass', 'ink', 4.5],
  ['ink', 'sand', 4.5],
];

function channel(value) {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

let failed = 0;

for (const [fg, bg, min] of pairs) {
  if (!colors[fg] || !colors[bg]) {
    console.error(`✖ Token faltante: ${!colors[fg] ? fg : bg}`);
    failed += 1;
    continue;
  }

  const ratio = contrast(colors[fg], colors[bg]);
  const ok = ratio >= min;
  console.log(`${ok ? '✔' : '✖'} ${fg} sobre ${bg}: ${ratio.toFixed(2)}:1 (mínimo ${min}:1)`);
  if (!ok) failed += 1;
}

if (failed > 0) {
  console.error(`\n${failed} par(es) no cumplen WCAG AA.`);
  process.exit(1);
}

console.log('\nTodos los pares cumplen WCAG AA.');
