// One Packet, One Genius Upgrade
// Entrypoint for the make.fun program/v1 harness: prints exactly one
// sentence (<= 180 characters) naming the single best upgrade for a
// packet of instant noodles, and mirrors it to entry.txt when the
// harness provides MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Bloom the seasoning packet in 1 tbsp shimmering oil off the heat for 10 seconds, then toss the drained noodles through it—glossy, slick, perfumed, tasting cooked, not boiled.";

function check(sentence: string): void {
  if (sentence.length > 180) {
    throw new Error(`sentence is ${sentence.length} characters, over the 180 limit`);
  }
  const terminators = sentence.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !sentence.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a full stop");
  }
}

check(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
}

console.log(SENTENCE);
