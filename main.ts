// Your Houseplant's One-Line Review of You
// Writes one houseplant review (<=199 chars, one line) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Fern's review of you: watering — feast, then nine days of drought; " +
  "light — one sunbeam, hogged by the cat; growth — in spite of you. " +
  "Grade: B for love, D for follow-through. Still here, thirsty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-199 characters: fail loudly instead of shipping an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 199) {
  throw new Error(
    `review is ${REVIEW.length} characters, outside the 1-199 gate`,
  );
}
if (REVIEW.includes("\n")) {
  throw new Error("review must be a single line");
}
// No trailing newline: the gate counts every character, 1-199.
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
process.stderr.write(
  `houseplant: wrote ${join(outDir, "entry.txt")} (${REVIEW.length} chars)\n`,
);
