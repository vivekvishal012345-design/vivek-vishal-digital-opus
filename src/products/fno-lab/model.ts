/**
 * F&O Lab's illustrative replay fixtures and display helpers.
 * All values are generated teaching placeholders, not exchange data.
 */
export const scenarios = [
  { id: "gap", name: "The gap-up reversal", note: "A strong open does not guarantee a strong close.", start: 22480, drift: -24, swing: 72, lesson: "Watch how the opening impulse fades. A directional view needs confirmation from the price structure." },
  { id: "volatility", name: "The volatility unwind", note: "When being right on direction is not enough.", start: 23120, drift: 9, swing: 48, lesson: "An option premium can fall even when the underlying moves in your favour. Implied volatility and time value matter." },
  { id: "expiry", name: "The expiry session", note: "Fast price changes and fragile premiums.", start: 23860, drift: -5, swing: 96, lesson: "Near expiry, gamma and theta can make position risk change quickly." },
];
export const shape = [0, 18, 31, 12, 38, 24, 52, 45, 67, 55, 78, 70, 91, 83, 100];
export const offsets = [-200, -100, 0, 100, 200];
export const fmt = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
