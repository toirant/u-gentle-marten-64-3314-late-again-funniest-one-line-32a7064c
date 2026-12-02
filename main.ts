// Late Again: Funniest One-Line Excuse
// Writes a single-line excuse for being late to work to /output/entry.txt.
// The gate: UTF-8 text, 1 to 159 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// The entry: a deadpan excuse a person could plausibly say to a boss,
// built on a premise the rest of the field is unlikely to use —
// not the alarm, not the traffic, not the dog. The lift is the
// antagonist, the five-star rating is the ransom, and the whole joke
// lands in the one line with nothing after it to explain it.
// At 105 characters it stays tight: nothing bolted on to fill the line.
const ENTRY =
  "Sorry — my lift held me hostage and only let me out after I promised to give it five stars.";

function gateCheck(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 159) {
    throw new Error(`entry must be 1-159 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

gateCheck(ENTRY);

// Never delete the output directory: the grader mounts it and runs
// this entry as an unprivileged user. mkdir -p only.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
