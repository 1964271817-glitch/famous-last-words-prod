// Famous Last Words Before Prod Breaks
// Writes the one line an AI coding agent drops right before it breaks
// production, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, single line, non-empty. Every check
// below mirrors that gate so a bad line fails here, loudly, before it is
// ever written — a program that silently writes an invalid entry is worse
// than one that refuses to write at all.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One-line change, no tests, straight to prod — what could possibly go wrong? It worked on my machine, and my machine is never wrong.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_CHARS} char cap`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // No control characters: the gate reads the file as plain UTF-8 text,
  // and stray control bytes would make the entry unreadable or invalid.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  // UTF-8 round-trip: the file the scorer reads must decode back to
  // exactly this line, byte for byte.
  const roundTrip = Buffer.from(line, "utf8").toString("utf8");
  if (roundTrip !== line) {
    throw new Error("entry line does not round-trip as UTF-8");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
