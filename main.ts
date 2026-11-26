// Rename the Planet — make.fun entry program (Node 22, stdlib only).
//
// Writes a single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Gate (competition.yaml): UTF-8 text, 1 to 200
// characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this line wins
// --------------------
// Venus is the planet the brief rewards most: the hottest world in the
// solar system, wrapped in acid clouds, beautiful in every telescope
// photo and lethal on the surface — the "why" is baked into the planet
// itself, not bolted on. "The Group Chat" is a fresh angle nobody reaches
// for first: everyone has been in that chat, everyone knows the dread of
// opening it, and the three-beat payoff (beautiful from afar / toxic up
// close / nobody ever leaves) mirrors the planet exactly — gorgeous at a
// distance, corrosive the moment you get near, and inescapable once you
// are in. No pun on "Venus" is needed; the joke lands on the idea, and
// every word earns its place in 93 characters.

const TEXT =
  'Venus, renamed "The Group Chat": beautiful from afar, toxic up close, and nobody ever leaves.';

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function charCount(text: string): number {
  return Array.from(text).length;
}

function validateEntry(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const n = charCount(text);
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${n}`);
  }
}

function main(): void {
  validateEntry(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry (${charCount(TEXT)} chars) to ${join(outDir, "entry.txt")}`);
}

main();
