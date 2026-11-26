// Rejected Olympic Sports — make.fun entry (program/v1, Node 22, stdlib only).
//
// The entry is one funny single-line sport the Olympics turned down:
// a made-up event, real enough to sound like a broadcast, absurd enough
// to be funny, short enough to fit in 200 characters.
//
// The program writes that single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and enforces the gate itself: the text must
// be UTF-8, 1 to 200 characters, a single line, and not only whitespace.
// No trailing newline is written, so the file holds exactly the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rejected sport. Two beats: a sprint, then the twist — the athletes
// sleep, and the judges score the snoring. The numbers (100 metres,
// 8 hours, three judges, out of 10) are what make it sound like a real
// broadcast event instead of a random joke.
const LINE =
  "Synchronized napping: four athletes sprint 100 metres to the nearest sofa, then sleep for 8 hours while three judges score their snoring out of 10.";

function fail(message: string): never {
  console.error(`rejected-olympic: ${message}`);
  process.exit(1);
}

const line = LINE;

// Gate: single line, 1–200 characters, not only whitespace.
if (line.length < 1 || line.length > 200) {
  fail(`line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line");
}
if (line.trim().length === 0) {
  fail("line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
