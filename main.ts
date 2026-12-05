import { mkdirSync, writeFileSync } from "node:fs";

// One line, written exactly as judged: no trailing newline, so the file
// holds the excuse and nothing else.
const line =
  "Every check passes in my context window; production, sadly, is outside my context window.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
