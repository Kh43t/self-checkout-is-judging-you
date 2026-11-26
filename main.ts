// The Self-Checkout Is Judging You — make.fun entry (v2).
//
// The program writes one fixed, deterministic line to /output/entry.txt:
// a smug self-checkout machine judging a shopper who bought twelve
// yogurts and nothing else. The same bytes are written on every run —
// no randomness, no clock, no network, no environment reads apart from
// an optional output-path override used only for local testing.
//
// The line: the till congratulates the shopper, then lands the sting —
// "meal-prepped rock bottom". The healthy-planning word (meal-prepped)
// collides with the lowest-point word (rock bottom), so the joke lands
// on one read with no setup. It is petty about the basket itself, it
// never reaches for the "unexpected item in the bagging area" gag
// everybody has already heard, and every word earns its place.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The gate only accepts 1-200 characters, so the cap lives in one place.
const MAX_CHARS = 200;

// The single judgmental self-checkout remark (must stay 1-200 chars).
function entryLine(): string {
  return "Twelve yogurts and nothing else. Congratulations \u2014 you have meal-prepped rock bottom.";
}

function main(): void {
  const line = entryLine();
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  // The grader reads the file as a different user, so make it readable
  // by everyone instead of relying on whatever umask is in effect.
  chmodSync(outPath, 0o644);
}

main();
