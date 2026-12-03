// Sell a Comb to a Bald Man in One Line — make.fun entry.
//
// The whole entry is one sales line: a snowblower pitched, dead straight,
// to the Sahara desert. The grader reads /output/entry.txt, so this
// entrypoint writes exactly that line there — nothing else, no trailing
// newline, 147 characters, inside the 199-character cap.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Snowblower for the Sahara, $299 — clears the driveway you don't own from the snow you'll never see. Financing available, common sense not included.";

// The gate only accepts 1–199 characters: refuse to write anything longer
// rather than silently submitting an invalid entry.
if (line.length < 1 || line.length > 199) {
  throw new Error(`sales line is ${line.length} characters, outside 1-199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
