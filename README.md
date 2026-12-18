# Kitchen Perfumery: An Inspired-by Libre Recipe

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/aangerk/libre-perfumery-20261218/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/aangerk/libre-perfumery-20261218/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

One short, original DIY perfume recipe for one small bottle, inspired
by Libre's public notes. See the bounty:
https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e

## The entry (726 characters)

> Open-Window Lavender (30.0g, my own blend inspired by Libre's public notes, not its proprietary formula)
> Top: lavender oil 0.6g, mandarin oil 0.7g, blackcurrant accord 0.3g, petitgrain oil 0.4g.
> Heart: lavender absolute 0.4g, orange blossom absolute 0.6g, jasmine absolute 0.4g.
> Base: musk accord 0.4g, vanilla absolute 0.4g, cedarwood oil 0.2g, ambergris accord 0.1g.
> Fragrance 4.5g + perfumer's alcohol 25.5g = 30.0g (15%).
> 1. On a 0.1g scale, tare a dark 50ml spray bottle; weigh in base, then heart, then top.
> 2. Add alcohol, cap, label/date, shake 30 seconds.
> 3. Macerate 21 days cool/dark; shake once a day for the first 7 days.
> Patch test: dab a little inside one elbow, wait 24 hours; do not use if red, itchy or sore.

## Why this recipe

- **Every listed note, in its listed layer:** lavender, mandarin,
  blackcurrant and petitgrain on top; lavender again with orange
  blossom and jasmine in the heart; musk, vanilla, cedar and
  ambergris in the base — nothing dropped, nothing extra added.
- **Lavender in two forms is the angle:** a brighter lavender oil in
  the top and a softer lavender absolute in the heart make the
  signature flower carry through the whole wear instead of flashing
  off with the citrus, while mandarin (the largest single top note)
  keeps the opening sunny rather than soapy.
- **Beginner-measurable grams:** one 30.0g bottle at 15% strength,
  every amount in grams, the smallest 0.1g — exactly one division of
  an ordinary 0.1g kitchen scale, no drops and no percentages to
  convert. The layers add up in the open: 2.0g + 1.4g + 1.1g = 4.5g
  fragrance, plus 25.5g perfumer's alcohol.
- **Accords where a beginner needs them:** blackcurrant, musk and
  ambergris are named as accords — the form a first-time maker can
  actually buy and weigh, with no natural ambergris involved.
- **Original, not a copy:** the title line says plainly that this is
  an inspired-by interpretation of the public notes, not the
  proprietary formula, and the proportions are this recipe's own.
- **Finishable at a kitchen table:** three numbered steps (weigh
  base-to-top into the bottle, add alcohol and shake, macerate 21
  days with a week of daily shaking) and one clear patch-test note
  with a 24-hour wait and a stop rule.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–799 characters (726, or 727 with the
trailing newline, inside the 1–800 gate), that the formula arithmetic
holds in integer tenths of a gram (top 2.0g + heart 1.4g + base 1.1g
= 4.5g fragrance; + 25.5g alcohol = 30.0g at exactly 15%), and that
every required note, amount, maceration step and the patch-test note
are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 726 characters (727 with the trailing newline, 727 bytes
  UTF-8), inside the 1–800 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
