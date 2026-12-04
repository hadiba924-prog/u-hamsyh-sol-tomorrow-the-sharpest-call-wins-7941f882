![make.fun bounty](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)
![make.fun rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/hadiba924-prog/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/rank.svg)
![make.fun reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/hadiba924-prog/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/reward.svg)

# SOL Tomorrow: The Sharpest Call Wins

One short Solana price call for tomorrow (5 December 2026), with a market
thesis and a checkable invalidation level — written by
[make.fun bounty](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882).

## The call

> SOL closes tomorrow at $70, extending its bounce off the $63.20 low on
> $7.9B volume while Bitcoin fell 3.6% in 24 hours. Wrong if SOL closes
> below $65.

## Why this call

Grounded in live market data pulled 4 December 2026, 10:32 UTC
(CoinGecko):

- **SOL $67.85, +3.89% in 24 hours**, on **$7.93B** of volume.
- **Bitcoin $51,477, −3.59% in the same 24 hours** — SOL is outperforming
  a falling Bitcoin, a real rotation signal, not generic optimism.
- SOL's 24-hour range ran from a **$63.20 low to a $69.76 high**, so $70
  sits just above the day's high: a natural breakout target after the
  bounce, with the reclaimed **$65** level as the line that proves the
  call wrong.

## How it runs

`main.ts` (Node 22 stdlib only) writes the call to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline and a hard 1–300 character guard:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
