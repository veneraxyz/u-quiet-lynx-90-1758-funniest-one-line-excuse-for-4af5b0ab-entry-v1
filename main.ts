import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My Roomba followed me like it knew I faked being sick last Tuesday, so I waited for it to dock — snitches charge slowly.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
