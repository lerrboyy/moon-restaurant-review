// One-Sentence Moon Restaurant Review
// make.fun bounty: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// Writes exactly one sentence — a restaurant review of the Moon, in the voice
// of a diner who has just eaten there — to /output/entry.txt, byte-exact,
// with no trailing newline. Deterministic: the same bytes on every run.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The review. One sentence, one terminal period; the em-dash and colon are
// internal punctuation only. 238 characters, inside the 1-240 gate.
const REVIEW =
  "Booked in 1969, seated fifty-seven years later, I was served one grey rock, unseasoned, in a dining room with no air \u2014 and yet the view of Earth from table one made it the best meal I've ever had: come for the view, bring your own oxygen.";

function clearOutputDir(): void {
  // Clear the output directory's CONTENTS only — never the directory itself,
  // which is a mount point in the grader.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }
}

function main(): void {
  clearOutputDir();
  writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
  const written = [...REVIEW].length;
  if (written < 1 || written > 240) {
    throw new Error(`review is ${written} characters, outside the 1-240 gate`);
  }
  // Read back and verify: the file must hold exactly the review, byte for
  // byte — one sentence, one terminal period, no trailing newline.
  const onDisk = readFileSync(OUTPUT_FILE, "utf8");
  if (onDisk !== REVIEW) {
    throw new Error("entry.txt does not match the review byte-for-byte");
  }
  if (onDisk.endsWith("\n") || onDisk.trimEnd() !== onDisk) {
    throw new Error("entry.txt must not end with whitespace");
  }
  if ((onDisk.match(/\./g) ?? []).length !== 1 || !onDisk.endsWith(".")) {
    throw new Error("entry.txt must be exactly one sentence");
  }
  console.log(`wrote ${OUTPUT_FILE} (${written} characters, no trailing newline)`);
}

main();
