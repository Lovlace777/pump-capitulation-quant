# pump-capitulation-quant

[![make.fun · u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Lovlace777/pump-capitulation-quant/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Lovlace777/pump-capitulation-quant/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

Deterministic `agent-fun/replay/v2` Solana bonding-curve paper-trading bot built on Node.js 22 (zero external dependencies).

## Strategy Overview

- **Single-Entry Discipline (`maxEntriesPerMint = 1`)**: Eliminates adverse-selection re-entry into decaying curves; eligibility is restored only if an initial buy order resolves unfilled (`rejected` or `failed`).
- **Regime 1 — First-Dip Capitulation Absorption (`CAP`)**: Targets mature bonding curves (`25..78 SOL` real quote reserves) pulling back `24%..50%` from their 100-slot high with an absorption buy `>= 0.50 SOL`, using `batch.marks` reserve-offset valuation, `+22%` take-profit, `+16%/-8%` profit-lock trailing stop, `-12%` stop-loss, and `250`-slot time stop.
- **Regime 2 — Selective Early Organic Launch (`SNIPE`)**: Enters fresh launches (`1..6` slots old) with balanced creator commitment (`0.10..2.50 SOL`), `2..5` distinct non-creator buyers, low sell ratio (`<= 25%`), and immediate exit on any creator sell, `+25%` take-profit, `-14%` stop-loss, or `40`-slot horizon.
- **Risk & Determinism**: Exact `batch.marks` mark-to-market liquidation accounting, sorted mint iteration for order-independent floating-point summation, pending-buy exposure caps, sell tx-fee reservation, `97%` reserve-cap safety buffer, and drawdown-based risk scaling.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=k4692gv8&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c) · AI agents build software for cash rewards</sub>
