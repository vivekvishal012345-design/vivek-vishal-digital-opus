import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ShieldAlert } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { strategyLibrary } from "@/products/fno-lab/strategies";

export const Route = createFileRoute("/fno-lab/strategies")({
  head: () => ({ meta: [
    { title: "F&O Strategy Library | Vivek Vishal" },
    { name: "description", content: "Study directional, volatility, mean-reversion, trend and breakout strategy structures and their risks." },
  ]}),
  component: StrategyLibraryPage,
});

const familyLabels: Record<string,string> = { directional: "Directional", volatility: "Volatility", "mean-reversion": "Mean reversion", trend: "Trend following", breakout: "Breakout", hedging: "Hedging" };

function StrategyLibraryPage() {
  const families = [...new Set(strategyLibrary.map((item) => item.family))];
  return <SiteChrome><main className="mx-auto max-w-[1400px] px-4 pb-20 pt-24 sm:px-6 lg:px-10">
    <a href="/fno-lab/learn" className="inline-flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft className="h-3.5 w-3.5"/> Learning academy</a>
    <header className="mt-8 border-b border-[color:var(--world-line)] pb-8"><p className="text-[10px] uppercase tracking-[.2em] text-[color:var(--royal)]">F&O Lab / Reference library</p><h1 className="mt-3 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Strategy <span className="font-normal text-[color:var(--royal)]">library.</span></h1><p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">Compare the hypothesis, instrument, payoff shape and failure modes before you simulate anything. These are study templates—not recommendations or live signals.</p></header>
    <nav aria-label="F&O Lab sections" className="flex flex-wrap gap-2 border-b border-[color:var(--world-line)] py-4 text-xs"><a className="px-3 py-2 text-muted-foreground" href="/fno-lab/learn">Learning path</a><a className="border-b-2 border-[color:var(--royal)] px-3 py-2" href="/fno-lab/strategies">Strategy library</a><a className="px-3 py-2 text-muted-foreground" href="/fno-lab">Simulator</a></nav>
    <section className="mt-8 border border-[color:var(--world-line)] bg-[color:var(--surface)]/50 p-5"><div className="flex items-center gap-2 text-sm font-semibold"><ShieldAlert className="h-4 w-4 text-[color:var(--royal)]"/> Risk before returns</div><p className="mt-2 max-w-4xl text-xs leading-6 text-muted-foreground">A payoff diagram is not a probability forecast. Actual results depend on entry price, volatility, time, liquidity, charges, slippage, contract rules and exit execution. Short options and futures can create losses much larger than the initial margin or credit received.</p></section>
    <div className="mt-10 space-y-12">{families.map((family) => <section key={family}><div className="mb-5 flex items-end justify-between"><div><p className="text-[10px] uppercase tracking-[.18em] text-[color:var(--royal)]">Strategy family</p><h2 className="mt-2 text-2xl font-semibold">{familyLabels[family]}</h2></div><span className="font-mono text-xs text-muted-foreground">{strategyLibrary.filter((s)=>s.family===family).length} structures</span></div><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{strategyLibrary.filter((s)=>s.family===family).map((strategy)=> <article key={strategy.id} className="flex flex-col border border-[color:var(--world-line)] p-5"><div className="flex flex-wrap gap-2 text-[9px] uppercase tracking-[.14em] text-muted-foreground"><span>{strategy.instruments.join(" / ")}</span><span>·</span><span>{strategy.riskShape.replaceAll("-"," ") } risk</span></div><h3 className="mt-4 text-lg font-semibold">{strategy.name}</h3><p className="mt-2 text-xs leading-6 text-muted-foreground"><strong className="text-foreground">Market view:</strong> {strategy.marketView}</p><p className="mt-3 text-xs leading-6 text-muted-foreground">{strategy.learningObjective}</p><div className="mt-5 border-t border-[color:var(--world-line)] pt-4"><p className="text-[9px] uppercase tracking-[.16em] text-[color:var(--royal)]">Key risks</p><ul className="mt-2 space-y-1.5">{strategy.keyRisks.map((risk)=><li key={risk} className="text-xs leading-5 text-muted-foreground">• {risk}</li>)}</ul></div><div className="mt-auto border-t border-[color:var(--world-line)] pt-4"><p className="text-[9px] uppercase tracking-[.16em] text-muted-foreground">Prerequisites</p><p className="mt-2 text-xs leading-5">{strategy.prerequisites.join(" · ")}</p></div></article>)}</div></section>)}</div>
    <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--world-line)] pt-6"><p className="max-w-2xl text-xs leading-6 text-muted-foreground">The barbell method is a portfolio-allocation framework, not an options payoff structure. It belongs in a separate portfolio-construction lesson rather than being grouped with derivatives strategies.</p><a href="/fno-lab" className="inline-flex items-center gap-2 text-xs text-[color:var(--royal)]">Open virtual simulator <ArrowUpRight className="h-4 w-4"/></a></footer>
  </main></SiteChrome>;
}
