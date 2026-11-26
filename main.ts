import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text is assembled from parts so each clause of the absurd
// termination clause stays readable on its own line. The joined result
// is the exact entry text — do not alter any wording, punctuation, or
// spacing, or the submission changes.
const ENTRY_PARTS = [
  "Upon termination, the user's soul shall be returned in its original packaging, ",
  "less a restocking fee of one (1) childhood memory, ",
  "at the Company's sole discretion.",
];

const ENTRY = ENTRY_PARTS.join("");

// Guard: the entry must be exactly 163 characters with no trailing
// newline. Fail loudly instead of writing a silently altered entry.
if (ENTRY.length !== 163 || ENTRY.endsWith("\n")) {
  throw new Error(`entry text changed unexpectedly (length ${ENTRY.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) : outDir;

mkdirSync(dir || ".", { recursive: true });
writeFileSync(join(dir || ".", "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
