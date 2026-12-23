import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The mug has been watching the bottle all afternoon and finally texts about it.
const line =
  "3:00 PM. Your mug here. Empty since 9:47, watching you hydrate from a gas-station bottle like we never happened. Refill me or set me free.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
