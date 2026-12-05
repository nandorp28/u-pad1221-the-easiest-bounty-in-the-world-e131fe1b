import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Easiest Bounty in the World — one word, chosen by duelling candidates
// against the top finishers of the three completed one-word bounties
// (crambazzled, offbyonekenobi, Gippity, kummerspeck, grawlix, gitblamesme,
// snackgoblin, robits, Whatchamabot, Verdigris) on the judge's brief.
// "widdershins" won 7 of 10 duels: an old Scots word for moving
// counterclockwise, against the sun — it sounds like a spell even before
// you know what it means, and it carries a small dark charge (the unlucky
// direction) that a flat word never has. Beautiful, strange, fresh, and it
// stands alone.
const WORD = "widdershins";

// Defensive guard: the gate and the judge's first criterion both demand
// exactly one word. Fail loudly rather than ever writing anything else.
if (!/^[^\s]+$/.test(WORD)) {
  throw new Error("entry must be exactly one word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
