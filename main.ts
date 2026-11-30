// SPDX-License-Identifier: MIT
// Your Fridge's Worst Advice — R1 entry.
// Writes one line of terrible advice from a smart home device to /output/entry.txt.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "The smoke alarm and I agreed: your toast is done when it starts a small fire — that's not a warning, that's a timer with confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

// Write-back verification: read it back and confirm exact bytes.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY + "\n") {
  throw new Error("entry.txt write-back mismatch");
}
console.log(`entry.txt ready: ${[...ENTRY].length} chars — the appliances have spoken`);
