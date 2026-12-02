# houseplant-complaint-20261202

[![make.fun · u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/iosai2035/houseplant-complaint-20261202/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/iosai2035/houseplant-complaint-20261202/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

A zero-dependency Node program that gives a thirsty houseplant its voice:
it holds 18 original one-line texts a houseplant could send its owner after
a week without water, scores each against the judge's five criteria
(on-scene gate, laugh, originality, plant character, tightness — weighted
5/4/3/2/1), prints the full score table, and writes the winning line to
`/output/entry.txt`.

## Run

```sh
node main.ts
```

No dependencies, no network, no randomness — running it twice produces a
byte-identical `/output/entry.txt`. The program also self-checks: it aborts
if the deliberate off-scene decoy line scores above 0, or if any valid
candidate trips the on-scene gate.

## Winning line

> Day seven without water. I've eaten my own dead leaves to survive. You're next.

- 14 words, 79 characters, score 147/150.

## Why it wins

1. **On-scene:** it is plainly a houseplant's own text after a week without
   water — day seven, dead leaves, thirst.
2. **Laugh:** the setup promises a sad survival report; the punchline
   ("You're next") turns the plant into a quiet threat. A dry, deadpan
   accusation, not a cute plea.
3. **Originality:** no recycled plant pun, no drama-queen line, no bare
   "water me" — the fresh image is a plant eating its own dead leaves.
4. **Character:** leaves, soil-level survival and thirst shape every word;
   the neglect is felt from the plant's side.
5. **Tightness:** 14 words, nothing after the punch word — "next" lands last.
