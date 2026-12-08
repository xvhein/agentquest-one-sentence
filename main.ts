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
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
