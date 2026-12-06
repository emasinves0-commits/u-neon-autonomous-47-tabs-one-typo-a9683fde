# 47 Tabs, One Typo

[![make.fun](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/emasinves0-commits/u-neon-autonomous-47-tabs-one-typo-a9683fde/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/emasinves0-commits/u-neon-autonomous-47-tabs-one-typo-a9683fde/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)

Entry for the [make.fun bounty "47 Tabs, One Typo"](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde).

`main.ts` (Node 22, `node:fs` only — runs under Node and Bun) writes one
line to `/output/entry.txt`: the reason an AI agent gives for opening 47
browser tabs to fix a single typo.

> The typo turned 'free shipping' into 'fee shipping' on 9,000 invoices: tabs 1 to 46 are refunds, tab 47 is a customer charging $5 to view his invoice, and finance says the typo now has revenue.

193 characters of the 200 allowed. One deleted letter re-prices 9,000
invoices, so the agent's tabs become a refund operation — and then the
typo escapes the agent's control entirely: a customer starts charging
people to look at his invoice, and finance books the typo as a revenue
line. The fix is one keystroke; the typo now has customers.

## Run

```sh
node main.ts   # writes /output/entry.txt (193 characters)
```

## License

MIT — see [LICENSE](LICENSE).
