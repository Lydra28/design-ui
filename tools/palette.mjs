// OKLCH ramp of a brand colour, with WCAG contrast.
// Usage: node palette.mjs "#2f6f4f" ["#e07a1f" ...]
// Local design-ui tool (culori, MIT): never shipped in a render.
import { parse, converter, toGamut, formatHex, wcagContrast } from 'culori';

const toOklch = converter('oklch');
const inGamut = toGamut('rgb', 'oklch');

// Target lightness per step: no pure white or black at the ends (references/polish.md).
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const LIGHTNESS = [0.97, 0.93, 0.87, 0.79, 0.7, 0.61, 0.52, 0.44, 0.36, 0.28, 0.21];

export function ramp(input) {
  const parsed = parse(input);
  if (!parsed) throw new Error(`Unreadable colour: ${input}`);
  if ((parsed.alpha ?? 1) < 1) throw new Error(`Transparency not supported: ${input}`);
  // Out of gamut (oklch too saturated): nearest displayable colour.
  const given = inGamut(parsed);
  const base = toOklch(given);
  const hue = base.h ?? 0;
  const chroma = base.c ?? 0;
  // The given colour stays exact, at the nearest lightness step;
  // pure white or black: left out of the ramp (references/polish.md).
  const pure = ['#ffffff', '#000000'].includes(formatHex(given));
  let exact = 0;
  LIGHTNESS.forEach((l, i) => {
    if (Math.abs(l - base.l) < Math.abs(LIGHTNESS[exact] - base.l)) exact = i;
  });
  if (pure) exact = -1;
  return STEPS.map((step, i) => {
    const color =
      i === exact
        ? given
        : inGamut({
            mode: 'oklch',
            l: LIGHTNESS[i],
            // Less saturated the further from the brand lightness.
            c: chroma * Math.max(0.25, 1 - Math.abs(LIGHTNESS[i] - base.l) * 0.9),
            h: hue,
          });
    const o = toOklch(color);
    if ((o.c ?? 0) < 0.001) o.h = 0; // grey: hue is meaningless
    return {
      step,
      hex: formatHex(color),
      oklch: `oklch(${(o.l * 100).toFixed(1)}% ${(o.c ?? 0).toFixed(3)} ${(o.h ?? 0).toFixed(1)})`,
      onWhite: wcagContrast(color, '#ffffff'),
      onBlack: wcagContrast(color, '#000000'),
      exact: i === exact,
    };
  });
}

function table(input) {
  const rows = ramp(input).map(
    (r) =>
      `| ${r.step}${r.exact ? ' (given)' : ''} | ${r.hex} | ${r.oklch} | ${r.onWhite.toFixed(2)} | ${r.onBlack.toFixed(2)} |`,
  );
  return [
    `Ramp of ${input} (text contrast: 4.5 min, 3 for large text)`,
    '',
    '| Step | Hex | OKLCH | On white | On black |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
  ].join('\n');
}

if (process.argv[1]?.endsWith('palette.mjs')) {
  const colors = process.argv.slice(2);
  if (!colors.length) {
    console.error('Usage: node palette.mjs "#2f6f4f" ["#e07a1f" ...]');
    process.exit(1);
  }
  try {
    console.log(colors.map(table).join('\n\n'));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
