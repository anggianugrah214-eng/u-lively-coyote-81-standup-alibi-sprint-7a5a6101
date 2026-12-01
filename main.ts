// main.ts — "Standup Alibi Sprint" entry (program/v1, Node 22).
//
// The program writes one excuse for missing the morning standup to
// /output/entry.txt. The gate accepts UTF-8 text of 1 to 180 characters,
// so the program refuses to write anything outside that range.
//
// Run it as the grader does:
//   node main.ts
// or locally with an output override:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// --- The excuse, built from named parts ------------------------------

// The apology: it is an excuse for missing the morning standup, first.
const apology = "Sorry I missed standup";

// The culprit: a cat, doing exactly what cats do.
const culprit = "my cat sat on my laptop during the invite";

// The twist: the cat answered the invite, in the only way a cat can.
const twist = "and RSVP'd 'maybe' with her butt.";

const entry = `${apology} — ${culprit} ${twist}`;

// --- The gate's own cap, enforced before anything is written --------

const MIN_CHARS = 1;
const MAX_CHARS = 180;

if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
  console.error(
    `entry is ${entry.length} characters, outside the gate's ${MIN_CHARS}-${MAX_CHARS} range; refusing to write`,
  );
  process.exit(1);
}
if (entry.trim() !== entry || entry.trim().length === 0) {
  console.error("entry must be non-blank text with no leading or trailing whitespace");
  process.exit(1);
}
if (entry.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (entry.includes("  ")) {
  console.error("entry must not contain double spaces");
  process.exit(1);
}
// The task asks for a single sentence: exactly one sentence terminator,
// and it must close the line.
const terminators = (entry.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(entry)) {
  console.error("entry must be exactly one sentence");
  process.exit(1);
}

// --- Write it ---------------------------------------------------------

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
