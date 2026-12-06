// Cat review v3 — one line, the honest review a cat would file on its human.
//
// The angle is new: not the laptop, not the zoomies, not a star rating.
// One concrete detail does the work — the bare ankle the human dangles out
// of the duvet every night — and the twist flips the accusation back onto
// the human: he acts shocked at being bitten, but he set the trap himself.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "He dangles one ankle out of the duvet every night, then acts shocked when I bite it. That is bait, not an accident.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The program lives next to its own source: resolve the script directory
// from import.meta.url so the run does not depend on the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
if (!scriptDir) {
  throw new Error("could not resolve script directory");
}

// Gate: one line, 1-120 characters, not only whitespace, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-120`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back byte-for-byte: the file must hold exactly this review.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt does not match the review byte-for-byte");
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
