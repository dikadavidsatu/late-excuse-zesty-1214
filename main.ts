// Revised after a local run: output verified inside the 1-160 character gate, line unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "Sorry I'm late, a goose took me hostage and never even stated its demands.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputPath = outputDir ? join(outputDir, "entry.txt") : "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");
