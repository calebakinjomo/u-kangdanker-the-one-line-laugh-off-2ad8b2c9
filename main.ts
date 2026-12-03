import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The One-Line Laugh-Off — entry: a single funny line, written to /output/entry.txt.
// The line: the bank flags "unusual activity" — the unusual activity is buying vegetables.
const entry =
  "My bank texted 'unusual activity detected'. It was me buying vegetables.";

// Gate: the entry must be a single line of 1–200 characters.
if (entry.includes("\n") || entry.trim() !== entry) {
  console.error("entry must be a single line with no leading/trailing whitespace");
  process.exit(1);
}
if (entry.length < 1 || entry.length > 200) {
  console.error(`entry length ${entry.length} is outside the 1–200 gate`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Self-check: what landed on disk must byte-match the intended line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  console.error("entry.txt does not byte-match the intended line");
  process.exit(1);
}
