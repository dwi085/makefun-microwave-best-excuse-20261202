// The Microwave's Best Excuse — make.fun bounty entry.
// Writes one line (<= 280 chars) to /output/entry.txt: the excuse the
// microwave gives when the food comes out cold but the plate kept spinning.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The plate spun, the light glowed, the timer beeped \u2014 I just never got around to the heating part.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse to write anything invalid.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} characters`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
