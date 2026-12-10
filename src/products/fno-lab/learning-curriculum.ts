/**
 * Structured learning catalogue. Content pages can be rendered from this
 * metadata without coupling the curriculum to the simulator or data provider.
 */

export type LearningLevel = "beginner" | "intermediate" | "advanced";
export type LearningArea =
  | "market-foundations"
  | "stock-understanding"
  | "technical-analysis"
  | "futures"
  | "options"
  | "strategy"
  | "risk";

export interface LearningModule {
  id: string;
  title: string;
  area: LearningArea;
  level: LearningLevel;
  summary: string;
  lessons: readonly string[];
  practicalExercise: string;
}

export const learningCurriculum: readonly LearningModule[] = [
  {
    id: "market-foundations",
    title: "Trading foundations",
    area: "market-foundations",
    level: "beginner",
    summary: "Understand how markets, exchanges, orders, liquidity and price discovery work.",
    lessons: ["Exchanges and market participants", "Market and limit orders", "Bid, ask and spread", "Liquidity and slippage", "Candlesticks and timeframes"],
    practicalExercise: "Read a sample order book and identify spread, liquidity and likely execution trade-offs.",
  },
  {
    id: "stock-understanding",
    title: "Understand the underlying stock",
    area: "stock-understanding",
    level: "beginner",
    summary: "Connect a company's business and financial profile to the behaviour and risks of its shares.",
    lessons: ["Business model and sector", "Revenue, profit and cash flow", "Debt and balance-sheet strength", "Valuation basics", "Quality, value, growth and momentum", "Market capitalisation and volatility"],
    practicalExercise: "Compare two curated companies using the same small set of fundamental and risk measures.",
  },
  {
    id: "price-action",
    title: "Price action and market structure",
    area: "technical-analysis",
    level: "beginner",
    summary: "Read trends, ranges, support, resistance, breakouts and reversals before adding indicators.",
    lessons: ["Higher highs and higher lows", "Lower highs and lower lows", "Support and resistance", "Consolidation and breakout", "Retest and failed breakout", "Double tops, bottoms and head-and-shoulders"],
    practicalExercise: "Mark a trend, a range and a possible invalidation level on a sample chart.",
  },
  {
    id: "indicators",
    title: "Technical indicators",
    area: "technical-analysis",
    level: "intermediate",
    summary: "Learn what common indicators measure, how they are calculated and where they can mislead.",
    lessons: ["Simple and exponential moving averages", "RSI", "MACD", "VWAP", "ATR and ADX", "Volume and volume-weighted signals"],
    practicalExercise: "Apply two indicators to the same chart and explain whether they confirm or conflict with price structure.",
  },
  {
    id: "bands-channels",
    title: "Bands, channels and volatility",
    area: "technical-analysis",
    level: "intermediate",
    summary: "Study volatility contraction, expansion, mean reversion and price rejection.",
    lessons: ["Bollinger Bands", "Bollinger Band squeeze", "Band walks and rejection", "Keltner Channels", "Regression channels", "Volatility regimes"],
    practicalExercise: "Compare a band squeeze breakout with a band rejection; record the conditions that would invalidate each interpretation.",
  },
  {
    id: "futures-basics",
    title: "Futures: long and short",
    area: "futures",
    level: "beginner",
    summary: "Understand futures exposure, contract specifications, mark-to-market and leverage.",
    lessons: ["Futures contract basics", "Long futures", "Short futures", "Expiry and settlement", "Lot size and margin", "Basis and rollover"],
    practicalExercise: "Simulate a long and a short futures position and compare P&L under the same price path.",
  },
  {
    id: "options-basics",
    title: "Options: calls and puts",
    area: "options",
    level: "beginner",
    summary: "Understand rights, obligations, premiums, moneyness and expiry outcomes.",
    lessons: ["Call and put options", "Buyer versus writer", "ITM, ATM and OTM", "Intrinsic and time value", "Expiry payoff", "Contract specifications"],
    practicalExercise: "Build a simple payoff profile for a long call and a long put.",
  },
  {
    id: "option-greeks",
    title: "Option Greeks and implied volatility",
    area: "options",
    level: "intermediate",
    summary: "Understand how price, time and volatility affect option premiums.",
    lessons: ["Delta", "Gamma", "Theta", "Vega", "Rho", "Implied versus realised volatility"],
    practicalExercise: "Change one input at a time in a clearly labelled illustrative option-pricing model.",
  },
  {
    id: "directional-strategies",
    title: "Directional strategies",
    area: "strategy",
    level: "intermediate",
    summary: "Compare bullish and bearish futures and options structures.",
    lessons: ["Long call and long put", "Long and short futures", "Bull call spread", "Bear put spread", "Bull put spread", "Bear call spread"],
    practicalExercise: "Select a market view and compare defined-risk and unhedged alternatives.",
  },
  {
    id: "volatility-strategies",
    title: "Volatility and range strategies",
    area: "strategy",
    level: "advanced",
    summary: "Explore strategies designed around expected movement, range and volatility conditions.",
    lessons: ["Long and short straddle", "Long and short strangle", "Iron condor", "Iron butterfly", "Calendar and diagonal spreads", "Volatility crush and event risk"],
    practicalExercise: "Compare payoff, breakevens and risk under multiple expiry scenarios.",
  },
  {
    id: "risk-management",
    title: "Risk management and trade review",
    area: "risk",
    level: "beginner",
    summary: "Make risk, position sizing and post-trade learning central to every simulation.",
    lessons: ["Risk per trade", "Position sizing", "Stop-loss and invalidation", "Risk/reward and breakeven", "Drawdown and losing streaks", "Trading journal and review"],
    practicalExercise: "Set a maximum loss before entering a virtual trade and review whether the position respected it.",
  },
];
