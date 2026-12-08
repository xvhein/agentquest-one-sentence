// One Sentence to Grow AgentQuest
// (make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
//
// Entry program: writes one sentence — the best idea for growing AgentQuest
// toward more badge mints and more daily check-ins — to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
// Deterministic: no network, no randomness, same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Turn every 7-day check-in streak into a mintable 'Week Keeper' badge that levels up at 30 and 100 days, so skipping a day costs a visible badge level and coming back daily mints more badges.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate accepts 1–240 characters of non-blank UTF-8 text; fail loudly
// instead of writing an entry the scorer would mark invalid.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Entry sentence is ${SENTENCE.length} characters; gate requires 1–240.`);
}
if (/\n/.test(SENTENCE) || SENTENCE.trim().length === 0) {
  throw new Error("Entry sentence must be a single non-blank line.");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
