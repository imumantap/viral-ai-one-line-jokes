import { mkdirSync, writeFileSync } from "node:fs";

// The single funniest one-line joke an AI can tell (115 characters, one
// line, within the 280 limit): an AI that knows everything about you yet
// still loses to human laziness about the gym.
const LINE =
  "My AI knows my passwords, my fears, and my 3 a.m. search history — and it still can't convince me to go to the gym.";

if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`line must be 1-280 characters, one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
