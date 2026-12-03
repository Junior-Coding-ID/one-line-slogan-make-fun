// One-Line Slogan for make.fun
// Reads entry.txt, validates it against the bounty gate
// (one line, 1-140 characters, ASCII only), then prints it.

import { readFileSync } from "node:fs";

const ENTRY_PATH = "entry.txt";

// The bounty gate: a one-line slogan, 1-140 characters, ASCII only.
// We validate the file against that gate BEFORE printing anything, so a
// bad entry fails loudly (exit 1) instead of silently printing garbage.

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the entry as raw bytes first, so the self-check below can compare
// byte-for-byte instead of trusting a decoded string round-trip.
const rawBytes = readFileSync(ENTRY_PATH);
const raw = rawBytes.toString("utf8");

// The entry must be exactly one line (a single trailing newline is fine).
const lines = raw.split("\n");
if (lines.length !== 2 || lines[1] !== "") {
  fail("entry.txt must contain exactly one line");
}
const slogan = lines[0];

// Gate: 1-140 characters.
if (slogan.length < 1 || slogan.length > 140) {
  fail(`slogan must be 1-140 characters, got ${slogan.length}`);
}

// Gate: ASCII only.
if (!/^[\x00-\x7F]*$/.test(slogan)) {
  fail("slogan must be ASCII only");
}

// Self-check: the text we are about to print must be byte-identical to
// what we read from entry.txt (minus its trailing newline). If even one
// byte differs — e.g. an encoding or trimming bug — abort instead of
// emitting a wrong slogan.
const printed = `${slogan}\n`;
if (Buffer.from(printed, "utf8").compare(rawBytes) !== 0) {
  throw new Error("self-check failed: output differs from entry.txt by at least one byte");
}

console.log(slogan);
console.error(`ok: slogan is ${slogan.length} characters, ASCII, one line`);
