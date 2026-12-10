/**
 * Educational strategy metadata. These are study templates, not trade signals.
 * Backtests must model costs, contract rules, survivorship and data limitations.
 */

export type StrategyFamily = "directional" | "volatility" | "mean-reversion" | "trend" | "breakout" | "hedging";
export type StrategyInstrument = "equity" | "index" | "future" | "option" | "multiple-options";
export type RiskShape = "defined" | "potentially-unlimited" | "depends-on-structure";

export interface StrategyDefinition {
  id: string;
  name: string;
  family: StrategyFamily;
  instruments: readonly StrategyInstrument[];
  marketView: string;
  learningObjective: string;
  riskShape: RiskShape;
  prerequisites: readonly string[];
  keyRisks: readonly string[];
}

export const strategyLibrary: readonly StrategyDefinition[] = [
  {
    id: "long-equity",
    name: "Long equity",
    family: "directional",
    instruments: ["equity"],
    marketView: "Bullish",
    learningObjective: "Understand ownership exposure, entry price and downside risk.",
    riskShape: "defined",
    prerequisites: ["Price action basics", "Position sizing"],
    keyRisks: ["Price can fall substantially", "Gap risk", "Concentration risk"],
  },
  {
    id: "short-equity",
    name: "Short equity (educational model)",
    family: "directional",
    instruments: ["equity"],
    marketView: "Bearish",
    learningObjective: "Understand borrowed-share short selling and why losses can exceed the initial sale proceeds.",
    riskShape: "potentially-unlimited",
    prerequisites: ["Short-selling mechanics", "Borrow and settlement constraints"],
    keyRisks: ["Potentially unlimited loss", "Borrow availability and costs", "Short squeezes"],
  },
  {
    id: "long-future",
    name: "Long futures",
    family: "directional",
    instruments: ["future"],
    marketView: "Bullish",
    learningObjective: "Model leveraged linear exposure and mark-to-market.",
    riskShape: "potentially-unlimited",
    prerequisites: ["Futures contract basics", "Margin and lot size"],
    keyRisks: ["Leverage", "Margin calls", "Gap and expiry risk"],
  },
  {
    id: "short-future",
    name: "Short futures",
    family: "directional",
    instruments: ["future"],
    marketView: "Bearish",
    learningObjective: "Model bearish linear exposure and mark-to-market.",
    riskShape: "potentially-unlimited",
    prerequisites: ["Futures contract basics", "Margin and lot size"],
    keyRisks: ["Leverage", "Potentially unlimited loss if price rises", "Margin calls"],
  },
  {
    id: "long-call",
    name: "Long call",
    family: "directional",
    instruments: ["option"],
    marketView: "Bullish",
    learningObjective: "Understand limited premium risk and upside convexity.",
    riskShape: "defined",
    prerequisites: ["Calls and puts", "Moneyness and premium"],
    keyRisks: ["Total premium loss", "Theta decay", "Implied-volatility decline"],
  },
  {
    id: "long-put",
    name: "Long put",
    family: "directional",
    instruments: ["option"],
    marketView: "Bearish",
    learningObjective: "Understand downside exposure with premium-limited buyer risk.",
    riskShape: "defined",
    prerequisites: ["Calls and puts", "Moneyness and premium"],
    keyRisks: ["Total premium loss", "Theta decay", "Implied-volatility decline"],
  },
  {
    id: "bull-call-spread",
    name: "Bull call spread",
    family: "directional",
    instruments: ["multiple-options"],
    marketView: "Moderately bullish",
    learningObjective: "Compare a debit spread with an outright long call.",
    riskShape: "defined",
    prerequisites: ["Long call", "Option payoff and breakeven"],
    keyRisks: ["Capped profit", "Expiry and execution costs"],
  },
  {
    id: "bear-put-spread",
    name: "Bear put spread",
    family: "directional",
    instruments: ["multiple-options"],
    marketView: "Moderately bearish",
    learningObjective: "Compare a debit put spread with an outright long put.",
    riskShape: "defined",
    prerequisites: ["Long put", "Option payoff and breakeven"],
    keyRisks: ["Capped profit", "Expiry and execution costs"],
  },
  {
    id: "long-straddle",
    name: "Long straddle",
    family: "volatility",
    instruments: ["multiple-options"],
    marketView: "Large move expected; direction uncertain",
    learningObjective: "Study buying volatility through an at-the-money call and put.",
    riskShape: "defined",
    prerequisites: ["Calls and puts", "Implied volatility", "Breakeven"],
    keyRisks: ["Combined premium decay", "Move may be too small", "Volatility contraction"],
  },
  {
    id: "short-straddle",
    name: "Short straddle",
    family: "volatility",
    instruments: ["multiple-options"],
    marketView: "Limited movement expected",
    learningObjective: "Understand premium collection and asymmetric tail risk.",
    riskShape: "potentially-unlimited",
    prerequisites: ["Option writing", "Margin", "Tail risk"],
    keyRisks: ["Potentially unlimited loss", "Large gap moves", "Margin expansion"],
  },
  {
    id: "long-strangle",
    name: "Long strangle",
    family: "volatility",
    instruments: ["multiple-options"],
    marketView: "Large move expected; direction uncertain",
    learningObjective: "Compare an out-of-the-money volatility position with a straddle.",
    riskShape: "defined",
    prerequisites: ["Long straddle", "Moneyness"],
    keyRisks: ["Requires a larger move", "Premium decay", "Volatility contraction"],
  },
  {
    id: "iron-condor",
    name: "Iron condor",
    family: "volatility",
    instruments: ["multiple-options"],
    marketView: "Range-bound within defined boundaries",
    learningObjective: "Understand a defined-risk, multi-leg short-premium structure.",
    riskShape: "defined",
    prerequisites: ["Credit spreads", "Option payoff", "Margin and execution"],
    keyRisks: ["Tail moves", "Execution across legs", "Volatility expansion"],
  },
  {
    id: "bollinger-reversion",
    name: "Bollinger Band rejection / mean reversion",
    family: "mean-reversion",
    instruments: ["equity", "index"],
    marketView: "Range-bound or mean-reverting conditions",
    learningObjective: "Study rejection at an outer band without assuming every band touch reverses.",
    riskShape: "depends-on-structure",
    prerequisites: ["Bollinger Bands", "Support and resistance", "Trend filters"],
    keyRisks: ["Strong trends can walk the bands", "False reversal signals", "Regime change"],
  },
  {
    id: "bollinger-squeeze",
    name: "Bollinger Band squeeze breakout",
    family: "breakout",
    instruments: ["equity", "index"],
    marketView: "Volatility contraction followed by possible expansion",
    learningObjective: "Study volatility compression and confirm whether a breakout follows.",
    riskShape: "depends-on-structure",
    prerequisites: ["Bollinger Bands", "Keltner Channels", "Volume and breakout confirmation"],
    keyRisks: ["False breakouts", "Low-volume moves", "Direction is not known in advance"],
  },
  {
    id: "moving-average-trend",
    name: "Moving-average trend following",
    family: "trend",
    instruments: ["equity", "index"],
    marketView: "Directional trend",
    learningObjective: "Study trend filters, crossovers and lag.",
    riskShape: "depends-on-structure",
    prerequisites: ["SMA and EMA", "Market structure", "Whipsaw risk"],
    keyRisks: ["Lagging signals", "Whipsaws in ranges", "Late entries"],
  },
  {
    id: "vwap-reclaim",
    name: "VWAP reclaim / rejection",
    family: "trend",
    instruments: ["equity", "index"],
    marketView: "Intraday directional bias",
    learningObjective: "Study price acceptance or rejection around volume-weighted average price.",
    riskShape: "depends-on-structure",
    prerequisites: ["VWAP", "Intraday volume", "Session structure"],
    keyRisks: ["Low-liquidity distortions", "Choppy sessions", "VWAP is not a standalone signal"],
  },
];
