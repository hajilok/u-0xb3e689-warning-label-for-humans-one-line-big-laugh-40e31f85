import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WARNING_LABEL =
  "WARNING: May explode if punctured, incinerated, or given the honest opinion it just asked for.";

function validateLabel(text: string): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`Invalid length: ${chars.length} chars (must be 1..160)`);
  }
  if (/[\r\n]/.test(text) || text.trim().length === 0) {
    throw new Error("Label must be a single non-empty line");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), validateLabel(WARNING_LABEL), "utf8");
