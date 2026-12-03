import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Brain, Hammer, Compass } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

const items = [
  { label: "Work", body: "Deputy Manager at Mahindra Manulife Mutual Fund, full-time, Oct 2026–Present.", icon: BriefcaseBusiness, tag: "The day job", number: "01" },
  { label: "Reading", body: "Fund commentaries and factsheets during the week; longer books on markets and behaviour on weekends.", icon: BookOpen, tag: "The quiet hours", number: "02" },
  { label: "Learning", body: "Slowly deepening the fixed-income side of the toolkit — credit, duration, and how debt category positioning plays out in portfolios.", icon: Brain, tag: "Study & practice", number: "03" },
  { label: "Building", body: "This site — writing the first essays, planning the library section, and figuring out what to publish first.", icon: Hammer, tag: "Side projects", number: "04" },
];

export const Route = createFileRoute("/now")({
  head: () => ({ meta: [
    { title: "Now — Vivek Vishal" },
    { name: "description", content: "What Vivek Vishal is focused on right now — work, reading, learning and things in progress this season." },
    { property: "og:title", content: "Now — Vivek Vishal" },
    { property: "og:description", content: "A short note on what I'm working on, reading and learning this season." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/now" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/now" }] }),
  component: NowPage,
});

function NowPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="grid gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Now · The present tense</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Life,<br/><em className="font-normal text-muted-foreground">currently.</em></h1></div>
        <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A snapshot of what has my attention in this chapter.</p>
      </motion.header>
      <section className="my-8 overflow-hidden border border-[#8b9a7d]/40 bg-[#303b32] sm:my-12"><div className="relative aspect-[16/6] min-h-[190px]"><img src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=2000&q=88" alt="An open notebook on a desk, ready for daily notes" className="absolute inset-0 h-full w-full object-cover" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-r from-[#202b24]/65 via-transparent to-[#202b24]/20"/></div><div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-[#e8dfcd]"><span className="text-[9px] uppercase tracking-[.22em]">Field journal / Entry 01</span><span className="text-[9px] uppercase tracking-[.18em] text-[#c4b89e]">A living note · Updated as life changes</span></div></section>
      <section className="py-4 sm:py-8"><div className="mb-7 flex items-center gap-3"><Compass className="h-4 w-4 text-[color:var(--royal)]"/><div><p className="text-[9px] uppercase tracking-[.2em] text-[color:var(--royal)]">Current coordinates</p><h2 className="mt-1 font-display text-3xl">Where the hours go.</h2></div></div>
        <div className="grid gap-3 md:grid-cols-2">{items.map((it,i)=>{const Icon=it.icon;return <motion.article key={it.label} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.08}} className="group grid min-h-[190px] grid-cols-[55px_1fr] gap-4 border border-border bg-[color:var(--surface)] p-5 transition-transform hover:-translate-y-1 sm:p-7"><div className="flex flex-col items-center justify-between border-r border-border pr-3"><span className="font-mono text-[9px] text-[color:var(--royal)]">{it.number}</span><Icon className="h-5 w-5 text-[color:var(--royal)]"/><span className="h-7 w-px bg-border"/></div><div className="flex flex-col justify-center"><p className="text-[9px] uppercase tracking-[.18em] text-muted-foreground">{it.tag}</p><h3 className="mt-2 font-display text-2xl">{it.label}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{it.body}</p></div></motion.article>})}</div>
      </section>
      <p className="flex items-center gap-2 border-t border-border pt-6 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground"><ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--royal)]"/> A small, honest corner of the internet.</p>
    </main>
  </SiteChrome>;
}
