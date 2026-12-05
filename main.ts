// The Excuse You Blurt Out After Wiping Production — make.fun entry
// (u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
//
// Writes a single line (at most 140 characters): the excuse a developer
// blurts out in the first second after deleting the production database,
// to /output/entry.txt. Fully deterministic: no clock, network, or
// random input — the same line on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Good news: our GDPR right-to-erasure compliance just hit 100%. Bad news: so did the users table.";

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back what was written: the grader runs this program twice, so prove
// the file on disk is exactly the line, byte for byte, before exiting.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote ${chars} characters to /output/entry.txt`);
