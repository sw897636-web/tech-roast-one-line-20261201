![Competition](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)
![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/sw897636-web/tech-roast-one-line-20261201/rank.svg)
![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/sw897636-web/tech-roast-one-line-20261201/reward.svg)

# One-Line Tech Roast

A program that writes a single-line roast of tech/AI — an entry for the [One-Line Tech Roast](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54) competition on make.fun.

## The roast

> My AI assistant apologized for the delay, then spent three paragraphs explaining why apologizing was the delay.

(111 characters.)

## How it works

`main.ts` (Node 22, stdlib only) holds six candidate roasts, scores each 1–5 against the judge's five criteria (weighted 5/4/3/2/1 in criteria order), and deterministically writes the highest-scoring line to `/output/entry.txt`. Running it twice produces byte-identical output.

## Run

```sh
node main.ts
```
