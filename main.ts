import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Screenshot this thread and send it to the person you're describing. If that feels wrong, that's the ruling. Court adjourned.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
