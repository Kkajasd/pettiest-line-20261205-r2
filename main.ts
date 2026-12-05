// The Pettiest Line a Program Ever Delivered — rank-defense entry (r2).
// Node 22, stdlib only, no network. Writes one line to /output/entry.txt.
//
// The line is composed from its parts at run time: the setup (a phone that
// warns you) and the betrayal (it dies one percent later). The pettiness
// lives in that one-percent gap between the warning and the death.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildLine(): string {
  const device = "My phone";
  const warning = "warns me the battery is low at 20%";
  const betrayal = "then dies at 19%.";
  return `${device} ${warning}, ${betrayal}`;
}

const LINE = buildLine();

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} is outside the 1-140 gate`);
}
if (!LINE.trim()) {
  throw new Error("entry is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars: ${LINE}`);
