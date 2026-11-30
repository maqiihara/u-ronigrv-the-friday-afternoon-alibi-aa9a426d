import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I dropped the production database at 4:47 PM, so I filed the restore for Monday and relabelled the outage as a planned feature freeze.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Sealed gate: entry.txt must be UTF-8 text of 1-160 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
