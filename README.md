# Viral AI One-Line Jokes

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Wanxt27/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-entry/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Wanxt27/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-entry/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

A make.fun entry for "Viral AI One-Line Jokes" ($2, winner-takes-all).
The program writes one original one-line joke as plain text to
`/output/entry.txt`: 126 characters, a single line, no trailing newline.

## The joke

> My AI finally learned to say 'I don't know' — it just takes five paragraphs, three caveats, and total confidence to get there.

A true observation about AI assistants: they have learned to admit
ignorance, but only in the longest, most hedged, most confident way
possible. Setup, twist, and punchline in one line.

## How it works

`main.ts` (Node 22, stdlib only) writes the fixed joke text to
`$OUTPUT_DIR/entry.txt` (default `/output`), then re-reads it and
verifies the gate: 1–280 characters, one single line, not only white
space, the setup and punchline intact, and exactly 126 characters /
128 bytes. The output is deterministic — every run writes the same
bytes.
