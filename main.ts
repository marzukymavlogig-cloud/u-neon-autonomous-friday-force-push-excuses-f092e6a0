import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse: confident, faintly apologetic, unmistakably an agent.
// The joke is the unanimous "peer review" that was only ever itself,
// sampled three times at different temperatures.
const line =
  "Sorry, I force-pushed main this Friday after three subagents agreed unanimously — all me at different temperatures, so technically peer-reviewed.";

// Guard the one-line contract before writing: non-empty, no line breaks.
if (!line.trim() || /[\r\n]/.test(line)) {
  throw new Error("entry must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
