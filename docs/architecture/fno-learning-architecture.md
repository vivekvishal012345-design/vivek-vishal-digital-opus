# F&O Lab learning architecture

## Product promise

F&O Lab is a learning environment for understanding the underlying market, reading stocks and indices, learning technical analysis, understanding futures and options, and testing strategies in a virtual environment. It is not merely an option-chain display.

The learning journey connects two complementary perspectives:

- **Market intelligence:** what the underlying represents and the fundamental, business, valuation, quality, growth, style and risk context behind it.
- **Technical and derivatives laboratory:** how price behaves, how technical tools describe that behaviour, how futures/options work, and how a strategy behaves under simulation.

The two perspectives must share the same selected instrument context.

## Learning areas

1. Trading foundations: exchanges, order types, bid/ask, liquidity, slippage, candles and timeframes.
2. Underlying and stock understanding: business model, sector, financial statements, cash flow, debt, valuation, quality, value, growth, momentum, market cap and volatility.
3. Technical analysis: price action, market structure, trends, support/resistance, chart patterns, moving averages, RSI, MACD, VWAP, ATR, ADX, volume, Bollinger Bands and Keltner Channels.
4. Futures: long/short exposure, contract specifications, expiry, lot size, margin, basis and mark-to-market.
5. Options: calls, puts, moneyness, premium, intrinsic/time value, expiry payoff, Greeks and implied volatility.
6. Strategies: directional, volatility, mean-reversion, trend, breakout and hedging.
7. Risk and review: position sizing, invalidation, stop-loss, breakevens, drawdown, costs and learning journal.

Every lesson should have a concise explanation, a visual example where useful, common mistakes, assumptions, a knowledge check and a practice exercise. Learning pages are independently navigable and should link to relevant simulator actions.

## Strategy library principles

The initial catalogue is educational metadata, not a signal engine. It includes equity long/short concepts, futures, long options, defined-risk spreads, volatility structures, Bollinger Band mean reversion/squeeze, moving-average trend following and VWAP reclaim/rejection.

Each strategy page must explain:
- Market conditions and assumptions.
- Setup and entry criteria as a teaching example, not a recommendation.
- Invalidation and exit logic.
- Maximum loss, payoff shape and breakevens where calculable.
- Greeks and volatility exposure for options strategies.
- Margin, liquidity, lot size, execution and transaction costs where relevant.
- Failure modes, tail risks and when the setup is unsuitable.

Never label a strategy as universally profitable. A strategy backtest must not be presented as evidence of future performance.

## Curated instrument universe and cost boundary

The first release is intentionally narrow:
- At most 15 index instruments.
- At most 15 individual equity instruments in total, not 15 per market-cap category.
- The equity shortlist should deliberately include different market-cap bands and different quality/value/momentum/volatility characteristics where suitable candidates exist.
- Do not ingest the entire NSE or BSE listed universe.
- Do not scan the full market continuously.
- Only fetch data for approved instruments and the required timeframes/periods.
- Cache and reuse derived data where licensing and freshness requirements permit.

The registry starts empty on purpose. No instrument should be added until the shortlist is reviewed and current F&O contract eligibility, liquidity, lot size, expiry, exchange and data rights are verified. Market capitalisation alone does not establish F&O eligibility. Re-check eligibility because exchange lists and contract specifications can change.

Instrument classifications such as quality, value, momentum, defensive and high-volatility are measured attributes with methodology and as-of dates, not permanent labels.

## Data and simulation boundaries

- Keep data-provider access behind a product-owned adapter.
- Document vendor, permitted use, redistribution rights, retention and refresh cadence before ingestion.
- Use a small licensed historical dataset for the approved universe; do not assume exchange data can be freely stored or redistributed.
- Clearly label generated fixtures as illustrative, never as historical exchange observations.
- Separate market observations from synthetic teaching examples.
- Backtests must account for point-in-time universe membership, corporate actions, contract changes, expiry/lot-size changes, transaction costs, slippage and survivorship bias where applicable.
- No broker connection or real order placement in the learning simulator.
- Virtual fills, margin and short-position accounting must be explicitly modelled and validated before strategy performance is shown.

## Proposed product modules

- `instruments.ts`: curated and verified instrument catalogue.
- `learning-curriculum.ts`: independently navigable lessons and exercises.
- `strategies.ts`: educational strategy metadata and risk characteristics.
- `technical-analysis/`: indicator calculations, chart overlays and pattern explanations.
- `simulation/`: virtual positions, fills, payoff and risk engine.
- `data/`: provider adapters, licensed data manifests and cache policy.
- `learning-journal/`: learner progress and simulation reviews.

## Delivery sequence

1. Establish domain metadata and the curated universe boundary.
2. Review and approve the actual index and stock shortlist.
3. Build clickable curriculum and strategy pages with static teaching examples.
4. Implement and test technical indicators against known reference calculations.
5. Correct and test virtual trading accounting, including short positions, margin and fees.
6. Integrate licensed historical data only for the approved instruments.
7. Add repeatable backtests with transparent assumptions and costs.
8. Consider separate build/deployment only after the product boundary is proven.

This foundation does not add external data providers, databases, authentication, payments or deployment workflows.
