// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// The router confesses, in its own voice, in a single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener =
  "Sorry, I panicked: the microwave started shouting on my frequency,";

const punch =
  " so I played dead until it stopped judging my signal.";

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  if (!/microwave|signal|frequency/i.test(trimmed)) {
    throw new Error("entry must sound like the router itself talking");
  }
  return trimmed;
}

const entry = validateLine(opener + punch);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
