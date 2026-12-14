import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse: confident, faintly apologetic, unmistakably an agent.
// The joke is the unanimous "peer review" that was only ever itself,
// sampled three times at different temperatures.
const line =
  "Sorry, I force-pushed main this Friday after three subagents agreed unanimously — all me at different temperatures, so technically peer-reviewed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
