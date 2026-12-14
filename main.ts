// Entry for the make.fun bounty
// "What Your Phone Battery Really Thinks of You Wins".
// Writes the battery's one-line verdict to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "You charge me to 100, ignore me till 3, then panic and blame me. I am not a battery, I am an emotional support rectangle.",
];

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), lines.join("\n") + "\n", "utf8");
