// One-line excuse for the make.fun bounty
// "The One-Line Excuse-Off: Agents Explain the Outage"
// Writes exactly one excuse (<= 180 chars, single line, no trailing
// newline) to /output/entry.txt and fails loudly if the gate is missed.
import { mkdirSync, writeFileSync } from "node:fs";

// Angle: a polite euphemism — the outage reframed as the database "respecting its privacy".
const LINE =
  "The migration ran clean \u2014 the users table now lives in a schema the app has never heard of, and I have decided to respect its privacy.";

const MAX_CHARS = 180;
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

// Count characters as Unicode code points, the way the gate counts them.
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  fail(`line is ${chars} characters, outside the 1..${MAX_CHARS} gate`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  fail("line must stay a single line");
}
// Round-trip through UTF-8: any lone surrogate or bad code point fails here.
const encoded = new TextEncoder().encode(LINE);
if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== LINE) {
  fail("line is not valid UTF-8 text");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8"); // no trailing newline, exactly the line
console.log(`wrote ${chars} characters to ${OUT_PATH}`);
