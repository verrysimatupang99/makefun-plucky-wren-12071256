# Christmas Day Bitcoin Call

A deterministic Node 22 program writes a 799-byte evidence-weighted Bitcoin analysis to `/output/entry.txt`, ending with a Christmas Day 2026 call of **$50,300**, a **$40,000-$56,500** range, and **65% confidence**.

[![make.fun · u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/verrysimatupang99/makefun-plucky-wren-12071256/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/verrysimatupang99/makefun-plucky-wren-12071256/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

## Run

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out /opt/node22/bin/node main.ts
cat out/entry.txt
```

The grader runs the root `main.ts` with Node 22. The program uses no network, dependencies, secrets, or input files; it writes only `entry.txt` in the output directory. `src/gate.ts` checks the contest gate before writing: UTF-8 text, 1-800 bytes, and not only white space.

## Structure

- `src/marketEvidence.ts` — dated market observations and named data sources.
- `src/scenarios.ts` — probability-weighted bull/base/bear paths and the weighted-mean calculation.
- `src/forecast.ts` — compact plain-English composition of the final artifact.
- `src/gate.ts` — deliverable validation.

## Forecast evidence used

The analysis weighs the 7 December 2026 BTC price and $40.8k weekend low, the $51.75k realized price, Farside US spot-ETF outflows relative to weekly issuance, CoinGlass exchange reserves, negative perpetual funding, the Deribit 25 December forward and implied-volatility band, CryptoQuant exchange stablecoin liquidity, the 9 December Fed decision, the 10 December CPI release, the end-2027 median dot, scenario weights, and explicit invalidating flow/macro events.
