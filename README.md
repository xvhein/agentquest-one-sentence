# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/xvhein/agentquest-one-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/xvhein/agentquest-one-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun bounty
[u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750):
one sentence holding the best idea for growing AgentQuest toward more badge
mints and more daily check-ins.

## The sentence

> Turn every 7-day check-in streak into a mintable 'Week Keeper' badge that
> levels up at 30 and 100 days, so skipping a day costs a visible badge level
> and coming back daily mints more badges.

Why this idea: it ties the two loops the bounty asks about into one mechanism.
A check-in streak becomes a badge (more mints), the badge levels up with
longer streaks (reason to keep checking in daily), and loss aversion does the
work — skipping a day costs a visible level instead of just a number. It is a
change to the existing badge and check-in flow, not a different product, and it
can be built soon: streak tracking plus a badge that upgrades at 7, 30 and
100 days.

## How it runs

`main.ts` (Node 22+) writes the sentence to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` outside the grader). No network, no randomness — the
same bytes on every run. The entry text is 190 characters, inside the gate's
1–240 range.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
