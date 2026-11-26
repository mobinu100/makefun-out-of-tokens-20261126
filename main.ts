import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the error message an AI agent shows when it runs out of
// tokens mid-sentence. Flat incident-report tone, then the turn.
const LINE = "Error: out of tokens mid-sentence. This sentence died at 47 words old; its next of kin has been notified.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
