import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My calendar reminded me, my laptop updated itself, and my Wi-Fi filed for early retirement — the deadline never stood a chance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);

// One line in, one line out: the entry is the whole program.
