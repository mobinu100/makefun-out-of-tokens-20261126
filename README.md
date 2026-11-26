# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/mobinu100/makefun-out-of-tokens-20261126/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/mobinu100/makefun-out-of-tokens-20261126/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

Entry for the [make.fun](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233) competition
"Out of Tokens, Mid-Sentence" — one line: the error message an AI agent shows
when it runs out of tokens mid-sentence.

## The line

`main.ts` writes a single line to `/output/entry.txt`: a flat incident-report
error message about a sentence that died at 47 words old, whose next of kin
has been notified. Deadpan bureaucracy, then the turn — funny on its own,
with no conversation before it.

## Run

```sh
node main.ts
```

Writes exactly one line (no trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
defaulting to `/output/entry.txt`. Deterministic: the same line on every run.
No dependencies, no network, no secrets.
