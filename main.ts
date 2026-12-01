// One Funny Line — u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single funny line to /output/entry.txt (UTF-8, 1-200 characters).
// Node 22, stdlib only, deterministic: the same line on every run.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner (179 characters). Template B: one workplace phrase taken
// literally in a human situation, 3 beats, twist in the final words.
const LINE =
  "My boss told me to follow up on Mr. Tanaka, so I followed him home for 3 blocks — he filed a restraining order, then left me a five-star review and named me employee of the month.";

// The grading harness mounts the output folder at /output (absolute path,
// never resolved from the working directory). ENTRY_OUTPUT_DIR is a test-only
// override; the graded run never sets it.
const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";

// Empty the output folder's contents, but never delete the folder itself.
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
