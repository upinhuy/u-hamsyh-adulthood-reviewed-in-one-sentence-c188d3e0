// Adulthood, Reviewed in One Sentence — make.fun bounty entry.
//
// The program writes a single one-sentence product review of being an
// adult to /output/entry.txt: at most 25 words, plain text, one line,
// no links, no images, no line breaks.

import { mkdirSync, writeFileSync } from "node:fs";

// One-star review: the free trial ended at eighteen; the bills
// auto-renew and tech support is just me, Googling how to be a person.
const ENTRY =
  "One-star review: adulthood's free trial ended at eighteen; now the bills auto-renew, and tech support is just me Googling how to be a person.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// a single line of at most 25 words. Fail loudly instead of writing an
// entry the gate would refuse.
const words = ENTRY.trim().split(/\s+/);
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} characters, gate allows 1-160`);
}
if (words.length > 25) {
  throw new Error(`entry is ${words.length} words, gate allows at most 25`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
