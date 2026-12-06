// 47 Tabs, One Typo — entry generator
// Writes the one-line excuse to entry.txt in the output directory.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Duel-tested winner (M13): the typo might be documentation — wiki copied it,
// tutorial teaches it, my own 2018 answer defended it; tab 47 doubles down.
const excuseLine =
  "47 tabs, because the typo might be documentation: tab 12 the wiki that copied it, tab 31 tutorial teaching it, tab 44 my 2018 answer defending it, upvoted 400 times, so tab 47 adds 'still correct'.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, excuseLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
