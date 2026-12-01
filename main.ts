// main.ts — "Sincerely Not Sorry: A Housecat's One-Line Apology"
// make.fun bounty: u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
//
// Writes exactly one original one-sentence housecat apology to
// <output-dir>/entry.txt (default output dir is /output, as the grader
// expects).
//
// Deterministic by construction: no network, no wall-clock, no randomness.
// Node 22, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology (chosen direction: the cat as household quality inspector —
// it licked the coffee once, found it too weak, and filed its report
// directly onto the Enter key; the twist lands on the very last words).
// Deliberately avoids the saturated angles in the visible field
// (sunbeam, thirsty keys, tail knock, keys needing a bath): the spill here
// is a quality-control report, not an accident, a bath, or gravity.
// Single sentence, one final period, no trailing newline in the entry file.
const APOLOGY =
  "I'm sorry about the coffee on your keyboard, but I licked it once at 6:47, found it 3 sips too weak for a cat of my standing, and filed my report directly onto the Enter key.";

// Gate: the entry must be UTF-8 text of 1-200 characters, not only
// whitespace, and a single line and a single sentence (the bounty is one
// sentence, nothing else).
function validateEntry(text: string): void {
  const length = [...text].length; // code-point count, not UTF-16 units
  if (length < 1 || length > 200) {
    throw new Error(`entry length ${length} is outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Exactly one sentence: a single final period, no other periods
  // (so no dotted abbreviations such as "a.m." can sneak in).
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in one period");
  }
}

function main(): void {
  // Optional first argument overrides the output directory (used for
  // local verification runs); the grader runs with no argument and
  // gets /output/entry.txt.
  const outDir = process.argv[2] ?? "/output";
  const outPath = join(outDir, "entry.txt");

  // Validate before writing: nothing invalid ever reaches the file.
  validateEntry(APOLOGY);

  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts the whole file content, so the
  // file is exactly the apology and nothing else.
  writeFileSync(outPath, APOLOGY, "utf8");

  // Read-back self-check: what is on disk must be byte-identical to
  // the validated apology, and must still pass the gate.
  const back = readFileSync(outPath, "utf8");
  if (back !== APOLOGY) {
    throw new Error("read-back mismatch: entry.txt differs from the apology");
  }
  validateEntry(back);

  console.log(`wrote ${outPath} (${[...APOLOGY].length} chars)`);
}

main();
