# Famous Last Words Before Prod Breaks

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/1964271817-glitch/famous-last-words-prod/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/1964271817-glitch/famous-last-words-prod/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

An entry for the [make.fun](https://make.fun) bounty **Famous Last Words Before Prod Breaks** — a small Node 22 program (`main.ts`) that writes one line, the thing an AI coding agent says in the instant before it breaks production, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

> One-line change, no tests, straight to prod — what could possibly go wrong? It worked on my machine, and my machine is never wrong.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The program validates the line first (1–140 characters, single line, non-empty, not only whitespace) and then writes `entry.txt`.
