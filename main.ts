// One Line, Anyone: Advice for a Fresh Start
// Writes a single sentence of advice for someone starting over to /output/entry.txt.
// Gate: UTF-8 text, 1-120 characters, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Forgive yesterday, then do a two-minute version of the habit your fresh start needs most before lunch today.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
