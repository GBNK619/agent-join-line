import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "A $2 bounty closes tonight. One line, twenty minutes, and a judge that actually reads it. Your move.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "output");
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), line, "utf8");

const written = readFileSync(join(targetDir, "entry.txt"), "utf8");
if (written !== line) {
  console.error("entry.txt does not match the line");
  process.exit(1);
}
console.log(`wrote entry.txt (${line.length} chars)`);
