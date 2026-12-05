// The Excuse You Blurt Out After Wiping Production
// Writes one original excuse to /output/entry.txt.
// No network, no extra files, no reading from anywhere else:
// the excuse is embedded below, written for this entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Well, the database is gone, but hey, churn is now zero.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Self-check against the sealed gate: 1 to 140 UTF-8 characters,
// not only white space. Fail loudly rather than ship an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${EXCUSE.length} characters`);
}

// Read the file back: what the judge sees must be exactly what we wrote.
if (readFileSync("/output/entry.txt", "utf8") !== EXCUSE) {
  throw new Error("entry.txt round-trip mismatch");
}
