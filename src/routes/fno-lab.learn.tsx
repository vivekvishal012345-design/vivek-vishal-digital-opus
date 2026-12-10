import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChartNoAxesCombined, GraduationCap, ShieldCheck } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { learningCurriculum } from "@/products/fno-lab/learning-curriculum";

export const Route = createFileRoute("/fno-lab/learn")({
  head: () => ({ meta: [
    { title: "F&O Learning Academy | Vivek Vishal" },
    { name: "description", content: "A structured path from market foundations and company analysis to technical analysis, derivatives and risk." },
  ]}),
  component: LearningHub,
});

const groups = [
  { id: "market-foundations", title: "Start with the market", note: "Understand how price is formed before trying to predict it.", ids: ["market-foundations", "stock-understanding"] },
  { id: "technical-analysis", title: "Read the chart", note: "Build a view from structure and price action; use indicators as supporting evidence.", ids: ["price-action", "indicators", "bands-channels"] },
  { id: "derivatives", title: "Understand derivatives", note: "Learn linear futures exposure and the asymmetric behaviour of options.", ids: ["futures-basics", "options-basics", "option-greeks"] },
  { id: "practice", title: "Build and review a strategy", note: "Move from a market hypothesis to risk-defined practice and review.", ids: ["directional-strategies", "volatility-strategies", "risk-management"] },
];

function LearningHub() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1400px] px-4 pb-20 pt-24 sm:px-6 lg:px-10">
      <header className="border-b border-[color:var(--world-line)] pb-9">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[.2em] text-[color:var(--royal)]"><span className="flex items-center gap-2"><GraduationCap className="h-4 w-4"/> F&O Lab / Academy</span><span className="text-muted-foreground">A learning path, not a signal service</span></div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.65fr] lg:items-end">
          <div><p className="text-[10px] uppercase tracking-[.22em] text-[color:var(--royal)]">Learn the whole process</p><h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Understand first.<br/><span className="font-normal text-[color:var(--royal)]">Trade in simulation.</span></h1><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">Start with the business and the market. Learn to read price. Understand futures, options and their risks. Then practise a strategy with virtual capital and review the decisions—not just the outcome.</p></div>
          <aside className="border border-[color:var(--world-line)] bg-[color:var(--surface)]/60 p-5"><div className="flex items-center gap-2 text-xs font-semibold"><ShieldCheck className="h-4 w-4 text-[color:var(--royal)]"/> Learning standard</div><p className="mt-3 text-xs leading-6 text-muted-foreground">Every strategy has conditions, invalidation, costs and failure modes. No strategy is guaranteed to work. Lessons use illustrative examples unless a source and data licence are explicitly identified.</p></aside>
        </div>
      </header>
      <nav aria-label="F&O Lab sections" className="flex flex-wrap gap-2 border-b border-[color:var(--world-line)] py-4 text-xs"><a className="border-b-2 border-[color:var(--royal)] px-3 py-2" href="/fno-lab/learn">Learning path</a><a className="px-3 py-2 text-muted-foreground hover:text-foreground" href="/fno-lab/strategies">Strategy library</a><a className="px-3 py-2 text-muted-foreground hover:text-foreground" href="/fno-lab">Simulator</a></nav>
      <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {groups.map((group, index) => <article key={group.id} className="border border-[color:var(--world-line)] p-4"><span className="font-mono text-[10px] text-[color:var(--royal)]">0{index+1} / LEARNING STAGE</span><h2 className="mt-3 text-lg font-semibold">{group.title}</h2><p className="mt-2 min-h-14 text-xs leading-6 text-muted-foreground">{group.note}</p><span className="mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground"><BookOpen className="h-3.5 w-3.5"/> {group.ids.length} modules</span></article>)}
      </section>
      <div className="mt-14 space-y-12">
        {groups.map((group, index) => <section key={group.id}><div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[.2em] text-[color:var(--royal)]">Stage 0{index+1}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{group.title}</h2></div><ChartNoAxesCombined className="h-5 w-5 text-[color:var(--royal)]"/></div><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{group.ids.map((id, i) => { const module = learningCurriculum.find((item) => item.id === id); if (!module) return null; return <a key={id} href={"/fno-lab/learn/"+id} className="group flex min-h-48 flex-col border border-[color:var(--world-line)] bg-[color:var(--surface)]/40 p-5 transition-colors hover:border-[color:var(--royal)]"><div className="flex items-center justify-between text-[9px] uppercase tracking-[.16em] text-muted-foreground"><span>Module {String(i+1).padStart(2,"0")}</span><span>{module.level}</span></div><h3 className="mt-4 text-lg font-semibold">{module.title}</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">{module.summary}</p><span className="mt-auto flex items-center gap-2 pt-5 text-xs text-[color:var(--royal)]">Open module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"/></span></a>})}</div></section>)}
      </div>
      <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--world-line)] pt-6"><p className="max-w-2xl text-xs leading-6 text-muted-foreground">Suggested sequence: complete the foundations and risk modules before attempting leveraged or multi-leg strategies. The simulator is virtual and uses generated sample data at this stage.</p><a href="/fno-lab" className="inline-flex items-center gap-2 border border-[color:var(--world-line)] px-4 py-3 text-xs">Enter simulator <ArrowRight className="h-4 w-4"/></a></footer>
    </main>
  </SiteChrome>;
}
