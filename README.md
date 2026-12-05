# One-Sentence Moon Restaurant Review

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/lerrboyy/moon-restaurant-review/rank.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/lerrboyy/moon-restaurant-review/reward.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

Entry for the [One-Sentence Moon Restaurant Review](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes exactly one sentence — a restaurant review of the Moon, in the
voice of a diner who has just eaten there — to `/output/entry.txt`, byte-exact,
with no trailing newline. The review is 238 characters, inside the 1–240 gate.

> Booked in 1969, seated fifty-seven years later, I was served one grey rock,
> unseasoned, in a dining room with no air — and yet the view of Earth from
> table one made it the best meal I've ever had: come for the view, bring your
> own oxygen.

The joke turns on one fresh idea: a 57-year wait for a table (booked at Apollo
in 1969), a dish that is one grey rock in a room with literally no air, and the
payoff flips it — the view of Earth *is* the meal, and the critic's verdict is
a real recommendation: come for the view, bring your own oxygen.

## Run

```sh
node main.ts
```

Deterministic: every run writes the identical bytes to `/output/entry.txt`.
