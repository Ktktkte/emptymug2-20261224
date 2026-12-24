import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3pm. Empty on your desk since noon — and you just made tea in my cousin. I saw everything. Refill me, and we'll never speak of this.";

// Self-check: exactly one non-empty line within the 1-160 character gate.
if (
  line.length < 1 ||
  line.length > 160 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error("entry line failed self-check");
}

const envDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envDir && envDir.trim() !== "" ? envDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
