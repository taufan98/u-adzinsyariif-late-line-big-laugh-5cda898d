// Late Line, Big Laugh — make.fun bounty u-adzinsyariif-late-line-big-laugh-5cda898d
//
// Writes one short funny line excusing being late to work to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, standard library only, no network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one original line, 106 characters, single line, no newline.
// A straight-faced excuse with a fresh twist — the GPS itself gives up.
const ENTRY =
  "Sorry I'm late — the traffic was so bad my GPS gave up and just started showing me pictures of the office.";

// Gate: UTF-8 text, 1-140 characters, not only whitespace, single line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-140 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back what was written: the file must hold exactly the entry,
// byte for byte, with no trailing newline added by the write.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the entry text");
}
console.log(`wrote ${ENTRY.length}-character entry to ${outPath}`);
