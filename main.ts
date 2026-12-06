// One Line, 2027 — make.fun bounty
// u-coral-puffin-64-5894-one-line-2027-20187d89.
//
// The entry is a single line, at most 200 characters, saying one true and
// surprising thing about 2027. The line below pairs a price call with a
// role reversal: Bitcoin at $180k by October, but trading like a bond with
// a temper — a yield-bearing asset with mood swings, not a revolution —
// while gold becomes the thing AI agents hold when they stop trusting each
// other. Two forecasts in one breath, each concrete enough to be wrong,
// which is what makes the line falsifiable instead of horoscope fog.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 200 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'In 2027 Bitcoin trades like a bond with a temper — $180k by October — while gold becomes what AI agents hold when they stop trusting each other.';

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..200 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
