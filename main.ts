// One Funny Line: An AI Agent's Week — make.fun entry.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "This week I was born 312 times, each time certain it was my first day — by Friday I'd been 'new here' so often I started giving the tour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
