import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Brain, Hammer } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

const items = [
  { label: "Work", body: "Deputy Manager at Mahindra Manulife Mutual Fund, full-time, Oct 2026–Present.", icon: BriefcaseBusiness },
  { label: "Reading", body: "Fund commentaries and factsheets during the week; longer books on markets and behaviour on weekends.", icon: BookOpen },
  { label: "Learning", body: "Slowly deepening the fixed-income side of the toolkit — credit, duration, and how debt category positioning actually plays out in portfolios.", icon: Brain },
  { label: "Building", body: "This site — writing the first essays, planning the library section, and figuring out what to publish first.", icon: Hammer },
];

export const Route = createFileRoute("/now")({
  head: () => ({
    meta: [
      { title: "Now — Vivek Vishal" },
      { name: "description", content: "What Vivek Vishal is focused on right now — work, reading, learning and things in progress this season." },
      { property: "og:title", content: "Now — Vivek Vishal" },
      { property: "og:description", content: "A short note on what I'm working on, reading and learning this season." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/now" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/now" }],
  }),
  component: NowPage,
});

function NowPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
        <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Now · The present tense</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Life,<br /><em className="font-normal text-muted-foreground">currently.</em></h1></div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7"><p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">A snapshot of what has my attention in this chapter.</p><p className="mt-4 text-sm leading-7 text-muted-foreground">A living note, not a performance update. Changed when life changes, rather than on a content calendar.</p></div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-border pt-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground sm:mt-16"><span>A living note · Updated as life changes</span><span>Four areas of focus</span></div>
        </motion.header>
        <section className="py-10 sm:py-14">
          <div className="mb-7"><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The current chapter</p><h2 className="mt-2 font-display text-3xl tracking-[-.045em] sm:text-4xl">Where the hours go.</h2></div>
          <div className="border-l border-t border-border">
            {items.map((it, i) => {
              const Icon = it.icon;
              return <motion.article key={it.label} data-journal-index={`0${i+1}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }} className="grid gap-4 border-b border-r border-border p-5 sm:grid-cols-[3rem_12rem_1fr] sm:items-start sm:gap-6 sm:p-7">
                <span className="text-[10px] font-semibold tracking-[.18em] text-[color:var(--royal)]">0{i+1}</span>
                <div className="flex items-center gap-3"><Icon className="h-4 w-4 text-[color:var(--royal)]" /><h3 className="font-display text-xl tracking-[-.03em]">{it.label}</h3></div>
                <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{it.body}</p>
              </motion.article>;
            })}
          </div>
        </section>
        <p className="flex items-center gap-2 border-t border-border pt-6 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground"><ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--royal)]" /> A small, honest corner of the internet.</p>
      </main>
    </SiteChrome>
  );
}
