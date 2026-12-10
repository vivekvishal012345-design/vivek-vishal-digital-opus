/**
 * Curated instrument universe for F&O Lab.
 *
 * This is intentionally not an exchange-wide security master. Only explicitly
 * approved instruments belong here. Keep each group capped at 15 until usage,
 * licensing and operating costs justify expansion.
 *
 * Empty initial lists are deliberate: populate only after instrument selection,
 * current F&O eligibility, contract liquidity and data rights are verified.
 */

export type InstrumentKind = "index" | "equity";
export type MarketCapBand = "large" | "mid" | "small" | "not-applicable";
export type InvestmentStyle = "quality" | "value" | "momentum" | "defensive" | "cyclical" | "high-volatility";
export type VolatilityProfile = "lower" | "moderate" | "higher" | "to-be-assessed";

export interface FnoInstrument {
  /** Stable internal identifier, not a broker or exchange token. */
  id: string;
  name: string;
  exchange: "NSE" | "BSE";
  symbol: string;
  kind: InstrumentKind;
  marketCapBand: MarketCapBand;
  styles: InvestmentStyle[];
  volatilityProfile: VolatilityProfile;
  /** Must be checked against current exchange contract specifications. */
  fnoEligible: true;
  /** Date of the latest eligibility and contract verification (YYYY-MM-DD). */
  eligibilityVerifiedOn: string;
  /** Data vendor/source and permitted use must be documented before ingestion. */
  dataSourceId: string;
}

export const MAX_INDEX_INSTRUMENTS = 15;
export const MAX_EQUITY_INSTRUMENTS = 15;

/**
 * Populate after a reviewed shortlist is approved.
 * Do not add the full NSE/BSE universe or infer eligibility from market cap.
 */
export const initialIndexInstruments: readonly FnoInstrument[] = [];
export const initialEquityInstruments: readonly FnoInstrument[] = [];

export function validateInstrumentUniverse(
  indices: readonly FnoInstrument[],
  equities: readonly FnoInstrument[],
): string[] {
  const errors: string[] = [];
  if (indices.length > MAX_INDEX_INSTRUMENTS) errors.push(`Index universe exceeds ${MAX_INDEX_INSTRUMENTS} instruments.`);
  if (equities.length > MAX_EQUITY_INSTRUMENTS) errors.push(`Equity universe exceeds ${MAX_EQUITY_INSTRUMENTS} instruments.`);

  const ids = [...indices, ...equities].map((instrument) => instrument.id);
  if (new Set(ids).size !== ids.length) errors.push("Instrument IDs must be unique.");

  for (const instrument of indices) {
    if (instrument.kind !== "index" || instrument.marketCapBand !== "not-applicable") {
      errors.push(`Index ${instrument.id} must use index kind and not-applicable market cap.`);
    }
  }
  for (const instrument of equities) {
    if (instrument.kind !== "equity" || instrument.marketCapBand === "not-applicable") {
      errors.push(`Equity ${instrument.id} must use equity kind and a market-cap band.`);
    }
  }
  return errors;
}
