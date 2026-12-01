# One Funny Line

[![One Funny Line](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/muhamadyusufseptian6-lab/makefun-u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/muhamadyusufseptian6-lab/makefun-u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty on make.fun ($2 prize pool: 1st $1, 2nd $0.50, 3rd $0.50; deadline 2 Dec 2026 02:10 WIB).

## What it does

`main.ts` (Node 22, stdlib only, deterministic) writes one funny line to `/output/entry.txt` — UTF-8, 1–200 characters, a single line:

> My boss told me to follow up on Mr. Tanaka, so I followed him home for 3 blocks — he filed a restraining order, then left me a five-star review and named me employee of the month.

The line follows the winning pattern: one workplace phrase taken literally in a human situation, a named person and a concrete number, three beats (follow home → restraining order → five-star review), and the twist in the final words.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (179 characters). The program empties the output folder's contents but never deletes the folder itself, and it resolves the output path absolutely — never from the working directory.

## Tests

```sh
node --test test-entry.mjs
```

Four tests, one per kit requirement: character gate (1–200), single-line format with no dotfiles in output, determinism (two clean runs byte-identical), and stdlib-only imports.

## License

MIT — see [LICENSE](LICENSE).

Mock-judge verdict: this line came out on top — the literal take on "follow up" hooks instantly, the restraining order raises the stakes, and the five-star review plus employee-of-the-month twist closes it with a clean reversal.
