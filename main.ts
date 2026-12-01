import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star: beautiful planet, awful tenants — they treat the only life-support system like a rental car.";

if (review.trim().length === 0 || [...review].length > 159) {
  throw new Error("review must be 1-159 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
