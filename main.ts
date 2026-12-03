import { mkdirSync, writeFileSync } from "node:fs";

// The One-Line Laugh-Off — entry: a single funny line, written to /output/entry.txt.
// The line: the bank flags "unusual activity" — the unusual activity is buying vegetables.
const entry =
  "My bank texted 'unusual activity detected'. It was me buying vegetables.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
