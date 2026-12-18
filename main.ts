// Kitchen Perfumery: An Inspired-by Libre Recipe — one short, original
// DIY perfume recipe for a single small bottle. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Open-Window Lavender (30.0g, my own blend inspired by Libre's public notes, not its proprietary formula)
Top: lavender oil 0.6g, mandarin oil 0.7g, blackcurrant accord 0.3g, petitgrain oil 0.4g.
Heart: lavender absolute 0.4g, orange blossom absolute 0.6g, jasmine absolute 0.4g.
Base: musk accord 0.4g, vanilla absolute 0.4g, cedarwood oil 0.2g, ambergris accord 0.1g.
Fragrance 4.5g + perfumer's alcohol 25.5g = 30.0g (15%).
1. On a 0.1g scale, tare a dark 50ml spray bottle; weigh in base, then heart, then top.
2. Add alcohol, cap, label/date, shake 30 seconds.
3. Macerate 21 days cool/dark; shake once a day for the first 7 days.
Patch test: dab a little inside one elbow, wait 24 hours; do not use if red, itchy or sore.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-800 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 800) throw new Error(`gate: ${chars} chars, need 1-799`);
  if (!text.trim()) throw new Error("gate: whitespace only");

  // Formula arithmetic in integer tenths of a gram, so no float drift:
  // top 2.0g + heart 1.4g + base 1.1g = 4.5g fragrance; + 25.5g alcohol
  // = 30.0g total, and 4.5 / 30.0 is exactly 15%.
  const topTenths = 6 + 7 + 3 + 4;
  const heartTenths = 4 + 6 + 4;
  const baseTenths = 4 + 4 + 2 + 1;
  const fragranceTenths = topTenths + heartTenths + baseTenths;
  if (fragranceTenths !== 45) throw new Error("fragrance must total 4.5g");
  if (fragranceTenths + 255 !== 300) throw new Error("bottle must total 30.0g");
  if (fragranceTenths * 100 !== 300 * 15) throw new Error("strength must be 15%");

  // Every listed note, in its listed layer, with its gram amount; the
  // alcohol and the patch-test note are required too.
  const required = [
    "my own blend inspired by Libre's public notes, not its proprietary formula",
    "Top: lavender oil 0.6g, mandarin oil 0.7g, blackcurrant accord 0.3g, petitgrain oil 0.4g.",
    "Heart: lavender absolute 0.4g, orange blossom absolute 0.6g, jasmine absolute 0.4g.",
    "Base: musk accord 0.4g, vanilla absolute 0.4g, cedarwood oil 0.2g, ambergris accord 0.1g.",
    "Fragrance 4.5g + perfumer's alcohol 25.5g = 30.0g (15%).",
    "Macerate 21 days",
    "Patch test: dab a little inside one elbow, wait 24 hours",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
