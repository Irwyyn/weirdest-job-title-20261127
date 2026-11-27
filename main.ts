// Weirdest Job Title entry: writes exactly one job title (50 chars, inside
// the gate's 1-60 characters) to /output/entry.txt, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Chief Vibes Officer for a Haunted Co-Working Space";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
