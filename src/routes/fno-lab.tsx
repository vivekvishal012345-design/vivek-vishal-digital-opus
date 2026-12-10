import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, ChartCandlestick, CircleHelp, Gauge, Pause, Play, RotateCcw, ShieldCheck, Wallet } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/fno-lab")({
  head: () => ({
    meta: [
      { title: "F&O Lab — Historical Futures & Options Simulator | Vivek Vishal" },
      { name: "description", content: "An education-first futures and options practice environment with market replay and virtual trading." },
      { property: "og:title", content: "F&O Lab — Learn by experiencing the market" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/fno-lab" }],
  }),
  component: FnoLab,
});

const scenarios = [
  { id: "gap", name: "The gap-up reversal", note: "A strong open does not guarantee a strong close.", start: 22480, drift: -24, swing: 72, lesson: "Watch how the opening impulse fades. A directional view needs confirmation from the price structure." },
  { id: "volatility", name: "The volatility unwind", note: "When being right on direction is not enough.", start: 23120, drift: 9, swing: 48, lesson: "An option premium can fall even when the underlying moves in your favour. Implied volatility and time value matter." },
  { id: "expiry", name: "The expiry session", note: "Fast price changes and fragile premiums.", start: 23860, drift: -5, swing: 96, lesson: "Near expiry, gamma and theta can make position risk change quickly." },
];
const shape = [0, 18, 31, 12, 38, 24, 52, 45, 67, 55, 78, 70, 91, 83, 100];
const offsets = [-200, -100, 0, 100, 200];
const fmt = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);

function FnoLab() {
  const [scenarioId, setScenarioId] = useState("gap");
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [balance, setBalance] = useState(100000);
  const [side, setSide] = useState("CE");
  const [strikeOffset, setStrikeOffset] = useState(0);
  const [positions, setPositions] = useState<{ label: string; qty: number; entry: number; current: number }[]>([]);
  const [lessonOpen, setLessonOpen] = useState(true);

  const prices = useMemo(() => shape.map((v, i) => Math.round(scenario.start + scenario.drift * i / 3 + (v - 50) * scenario.swing / 13 + Math.sin(i * 1.17) * scenario.swing * .24)), [scenario]);
  const spot = prices[step];
  const atm = Math.round(spot / 50) * 50;
  const chain = useMemo(() => offsets.map((offset) => {
    const strike = atm + offset;
    const timeValue = Math.max(12, 112 - Math.abs(strike - spot) * .27) * (1 - step / 75);
    return { strike, ce: Math.max(1, Math.round(Math.max(0, spot - strike) + timeValue)), pe: Math.max(1, Math.round(Math.max(0, strike - spot) + timeValue)), ceOi: 42 + (5 - Math.abs(offset / 50)) * 7 + step * .4, peOi: 38 + (5 - Math.abs(offset / 50)) * 8 - step * .2 };
  }), [atm, spot, step]);
  const selected = chain.find((r) => r.strike === atm + strikeOffset) ?? chain[2];
  const premium = side === "CE" ? selected.ce : selected.pe;
  const pnl = positions.reduce((sum, p) => sum + (p.current - p.entry) * p.qty, 0);
  const equity = balance + positions.reduce((sum, p) => sum + p.current * p.qty, 0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStep((s) => {
      if (s >= shape.length - 1) { setPlaying(false); return s; }
      return s + 1;
    }), speed === 5 ? 220 : speed === 2 ? 520 : 1000);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  useEffect(() => {
    setPositions((old) => old.map((p) => {
      const parts = p.label.split(" ");
      const row = chain.find((r) => r.strike === Number(parts[0]));
      return row ? { ...p, current: parts[1] === "CE" ? row.ce : row.pe } : p;
    }));
  }, [step, chain]);

  const reset = () => { setStep(0); setPlaying(false); setPositions([]); setBalance(100000); };
  const trade = (direction: "BUY" | "SELL") => {
    if (direction === "BUY" && balance < premium) return;
    setPositions((old) => [...old, { label: String(selected.strike) + " " + side, qty: direction === "BUY" ? 1 : -1, entry: premium, current: premium }]);
    setBalance((old) => old + (direction === "BUY" ? -premium : premium));
  };
  const closePosition = (index: number) => {
    const position = positions[index];
    if (!position) return;
    setBalance((old) => old + position.current * position.qty);
    setPositions((old) => old.filter((_, i) => i !== index));
  };
  // Scale only against observations revealed so far; future prices must not affect the replay display.
  const visiblePrices = prices.slice(0, step + 1);
  const visibleMin = Math.min(...visiblePrices) - 30;
  const visibleMax = Math.max(...visiblePrices) + 30;
  const chartPoints = visiblePrices.map((p, i) => {
    const x = step === 0 ? 0 : i / (prices.length - 1) * 760;
    return x + "," + (210 - (p - visibleMin) / (visibleMax - visibleMin) * 180);
  }).join(" ");

  return <SiteChrome>
    <main className="fno-lab mx-auto max-w-[1500px] px-4 pb-16 pt-24 sm:px-6 lg:px-10">
      <header className="border-b border-[color:var(--world-line)] pb-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]"><span className="grid h-8 w-8 place-items-center border border-[color:var(--world-line)]"><ChartCandlestick className="h-4 w-4"/></span> Vivek Vishal / Learning Terminal</div>
          <span className="text-[9px] uppercase tracking-[.18em] text-amber-400">Prototype · Sample data</span>
        </div>
        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Futures & Options / Historical practice</p><h1 className="mt-3 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">F&O <span className="font-normal text-[color:var(--royal)]">Lab.</span></h1><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">Learn how derivatives behave by stepping through a market session, making virtual decisions and reviewing what happened.</p></div>
          <div className="flex items-center gap-3 border border-[color:var(--world-line)] px-4 py-3 text-xs"><ShieldCheck className="h-4 w-4 text-[color:var(--royal)]"/> Education first. No real orders.</div>
        </div>
      </header>

      <section className="mt-7 grid gap-3 sm:grid-cols-3" aria-label="Practice scenarios">
        {scenarios.map((s, i) => <button key={s.id} onClick={() => { setScenarioId(s.id); setStep(0); setPlaying(false); setPositions([]); setBalance(100000); }} className={"fno-scenario text-left " + (scenarioId === s.id ? "is-selected" : "")}><span className="text-[9px] uppercase tracking-[.18em] text-[color:var(--royal)]">Scenario / 0{i + 1}</span><strong className="mt-3 block text-base">{s.name}</strong><span className="mt-1 block text-xs leading-5 text-muted-foreground">{s.note}</span></button>)}
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-[color:var(--world-line)] bg-[color:var(--surface)]/70 px-4 py-3">
        <div><strong className="text-sm">NIFTY · Illustrative session</strong><span className="ml-3 hidden text-xs text-muted-foreground sm:inline">15 steps · simulated intraday sequence</span></div>
        <label className="flex items-center gap-2 text-[9px] uppercase tracking-[.16em] text-muted-foreground">Replay speed <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="bg-transparent text-xs text-foreground"><option value={1}>1×</option><option value={2}>2×</option><option value={5}>5×</option></select></label>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(340px,.8fr)]">
        <section className="fno-panel min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--world-line)] px-4 py-3"><div><p className="text-[9px] uppercase tracking-[.18em] text-muted-foreground">Underlying / NIFTY</p><div className="mt-1 flex items-baseline gap-3"><strong className="font-mono text-2xl tabular-nums">{fmt(spot)}</strong><span className="font-mono text-xs text-[color:var(--royal)]">{spot >= prices[0] ? "+" : ""}{fmt(spot - prices[0])} pts</span></div></div><div className="text-right"><p className="text-[9px] uppercase tracking-[.18em] text-muted-foreground">Replay time</p><p className="mt-1 font-mono text-sm tabular-nums">09:{String(15 + step * 3).padStart(2, "0")} IST</p></div></div>
          <div className="px-3 pb-3 pt-5 sm:px-5"><div className="flex items-center justify-between text-[9px] uppercase tracking-[.15em] text-muted-foreground"><span>Illustrative price path</span><span>Step {step + 1} / {shape.length}</span></div>
            <svg viewBox="0 0 760 230" role="img" aria-label="Illustrative Nifty price path during replay" className="mt-3 h-[210px] w-full overflow-visible">{[35,90,145,200].map((y) => <line key={y} x1="0" x2="760" y1={y} y2={y} stroke="currentColor" opacity=".1" strokeDasharray="3 6"/>)}<polyline points={chartPoints} fill="none" stroke="var(--royal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--world-line)] pt-4"><div className="flex items-center gap-2"><button onClick={reset} className="fno-icon-button" aria-label="Reset replay"><RotateCcw className="h-4 w-4"/></button><button onClick={() => setStep((s) => Math.max(0, s - 1))} className="fno-icon-button" aria-label="Previous step">−</button><button onClick={() => setPlaying((p) => !p)} className="fno-play-button">{playing ? <Pause className="h-4 w-4"/> : <Play className="h-4 w-4"/>}{playing ? "Pause" : "Play replay"}</button><button onClick={() => setStep((s) => Math.min(shape.length - 1, s + 1))} className="fno-icon-button" aria-label="Next step">+</button></div><input aria-label="Replay progress" type="range" min="0" max={shape.length - 1} value={step} onChange={(e) => { setPlaying(false); setStep(Number(e.target.value)); }} className="w-full accent-[color:var(--royal)] sm:max-w-[230px]"/></div>
          </div>
        </section>

        <section className="fno-panel">
          <div className="flex items-center justify-between border-b border-[color:var(--world-line)] px-4 py-3"><div><p className="text-[9px] uppercase tracking-[.18em] text-muted-foreground">Virtual account</p><p className="mt-1 font-mono text-2xl tabular-nums">₹{fmt(equity)}</p></div><Wallet className="h-5 w-5 text-[color:var(--royal)]"/></div>
          <div className="grid grid-cols-2 gap-px bg-[color:var(--world-line)]"><div className="bg-[color:var(--surface)] p-4"><span className="text-[9px] uppercase tracking-[.15em] text-muted-foreground">Available cash</span><strong className="mt-2 block font-mono text-lg">₹{fmt(balance)}</strong></div><div className="bg-[color:var(--surface)] p-4"><span className="text-[9px] uppercase tracking-[.15em] text-muted-foreground">Open P&L</span><strong className="mt-2 block font-mono text-lg">₹{fmt(pnl)}</strong></div></div>
          <div className="p-4"><div className="flex items-center justify-between"><span className="text-[9px] uppercase tracking-[.17em] text-muted-foreground">Your positions</span><span className="text-[10px] text-muted-foreground">{positions.length} open</span></div>{positions.length ? <div className="mt-3 space-y-2">{positions.map((p, i) => <div key={i} className="flex items-center justify-between gap-3 border-b border-[color:var(--world-line)] pb-2 text-xs"><span>{p.qty > 0 ? "LONG" : "SHORT"} · {p.label}</span><span className="ml-auto font-mono">₹{fmt((p.current - p.entry) * p.qty)}</span><button onClick={() => closePosition(i)} className="text-[10px] text-[color:var(--royal)] underline underline-offset-2">Close</button></div>)}</div> : <p className="mt-3 text-xs text-muted-foreground">No positions yet. Select a contract in the option chain to practise.</p>}</div>
        </section>
      </div>

      <section className="fno-panel mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--world-line)] px-4 py-3"><div><p className="text-[9px] uppercase tracking-[.18em] text-muted-foreground">Derivatives workspace</p><h2 className="mt-1 text-lg font-semibold">Option chain</h2></div><div className="flex gap-1 rounded-full border border-[color:var(--world-line)] p-1"><button onClick={() => setSide("CE")} className={"rounded-full px-4 py-1.5 text-xs " + (side === "CE" ? "bg-[color:var(--royal)] text-slate-950" : "text-muted-foreground")}>Calls</button><button onClick={() => setSide("PE")} className={"rounded-full px-4 py-1.5 text-xs " + (side === "PE" ? "bg-[color:var(--royal)] text-slate-950" : "text-muted-foreground")}>Puts</button></div></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-xs"><thead><tr className="text-[9px] uppercase tracking-[.14em] text-muted-foreground"><th className="px-4 py-3 font-medium">Call premium</th><th className="px-4 py-3 text-center font-medium">Call OI*</th><th className="px-4 py-3 text-center font-medium">Strike</th><th className="px-4 py-3 text-center font-medium">Put OI*</th><th className="px-4 py-3 text-right font-medium">Put premium</th></tr></thead><tbody>{chain.map((r) => <tr key={r.strike} className={"border-t border-[color:var(--world-line)] " + (strikeOffset === r.strike - atm ? "bg-[color:var(--royal)]/10" : "")}><td className="px-4 py-3 font-mono">{fmt(r.ce)}</td><td className="px-4 py-3 text-center font-mono text-muted-foreground">{Math.round(r.ceOi)}k</td><td className="px-4 py-2 text-center"><button onClick={() => setStrikeOffset(r.strike - atm)} className="rounded px-3 py-1.5 font-mono font-semibold hover:bg-[color:var(--surface)]">{fmt(r.strike)}</button></td><td className="px-4 py-3 text-center font-mono text-muted-foreground">{Math.round(r.peOi)}k</td><td className="px-4 py-3 text-right font-mono">{fmt(r.pe)}</td></tr>)}</tbody></table></div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--world-line)] px-4 py-4"><div><span className="text-[9px] uppercase tracking-[.15em] text-muted-foreground">Selected contract</span><p className="mt-1 text-sm font-semibold">NIFTY {selected.strike} {side} <span className="font-mono text-[color:var(--royal)]">₹{fmt(premium)}</span></p></div><div className="flex gap-2"><button onClick={() => trade("BUY")} className="fno-trade-buy">Buy virtual</button><button onClick={() => trade("SELL")} className="fno-trade-sell">Sell virtual</button></div></div>
        <p className="px-4 pb-4 text-[10px] leading-5 text-muted-foreground">*Open interest, premiums and strikes are generated placeholders, not exchange observations.</p>
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <article className="fno-panel p-5"><div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[color:var(--royal)]"><BookOpen className="h-4 w-4"/> Session insight</div><h3 className="mt-3 text-xl font-semibold">{scenario.name}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{scenario.lesson}</p><button onClick={() => setLessonOpen((v) => !v)} className="mt-4 text-xs text-[color:var(--royal)]">{lessonOpen ? "Hide learning note" : "Show learning note"}</button>{lessonOpen && <p className="mt-3 border-l-2 border-[color:var(--royal)] pl-3 text-xs leading-6 text-muted-foreground">Pause the replay at different points. What changed: the underlying price, the option premium, or the time remaining? The full version will explain the actual market mechanics using licensed historical data.</p>}</article>
        <article className="fno-panel p-5"><div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[color:var(--royal)]"><Gauge className="h-4 w-4"/> Next in the build</div><h3 className="mt-3 text-xl font-semibold">From prototype to real replay</h3><ul className="mt-3 space-y-2 text-xs leading-6 text-muted-foreground"><li>01 · Licensed historical NIFTY option-chain snapshots</li><li>02 · Historical contract specifications, lot sizes and charges</li><li>03 · Greeks, implied volatility and open-interest history</li><li>04 · Multi-leg strategies, margin and trade review</li></ul><p className="mt-4 text-[10px] leading-5 text-muted-foreground">This prototype uses generated sample values only. It is not connected to an exchange, broker or live market feed.</p></article>
      </section>

      <footer className="mt-7 flex items-start gap-3 border-t border-[color:var(--world-line)] pt-5 text-[10px] leading-5 text-muted-foreground"><CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--royal)]"/><p>Educational prototype only. Virtual orders have no market execution and do not represent actual trading outcomes. No investment advice. Historical-data licensing and legal review are required before public historical replay is enabled.</p></footer>
    </main>
  </SiteChrome>;
}
