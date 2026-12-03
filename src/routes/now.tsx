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

function FieldIllustration() {
  return <svg viewBox="0 0 1000 330" className="h-full w-full" role="img" aria-label="Illustrated field journal with notebook, pencil and compass">
    <defs><linearGradient id="field-paper" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e9dfc9"/><stop offset="1" stopColor="#bba98b"/></linearGradient></defs>
    <rect width="1000" height="330" fill="#303b32"/><path d="M0 260Q230 180 450 250T1000 210V330H0Z" fill="#465647"/>
    <g transform="translate(210 35) rotate(-7 220 130)"><rect x="0" y="0" width="450" height="260" rx="8" fill="#704b36"/><rect x="16" y="12" width="418" height="236" rx="4" fill="url(#field-paper)"/><path d="M50 58H400M50 90H400M50 122H400M50 154H340M50 186H390" stroke="#887a62" strokeOpacity=".32" strokeWidth="2"/><text x="52" y="43" fill="#6c5841" fontSize="13" letterSpacing="4">FIELD NOTES / TODAY</text><path d="M375 28V228" stroke="#a48b68" strokeWidth="2"/></g>
    <g transform="translate(720 55) rotate(22)"><rect width="20" height="230" rx="8" fill="#c99d5e"/><path d="M0 0H20L10 -28Z" fill="#d9c6a4"/><path d="M0 220H20L10 250Z" fill="#554333"/></g>
    <circle cx="805" cy="88" r="42" fill="none" stroke="#d9bd8c" strokeWidth="4"/><path d="M805 52 817 91 805 83 793 91Z" fill="#d9bd8c"/>
    <text x="44" y="300" fill="#e8dfcd" fontSize="12" letterSpacing="5">OBSERVE · LEARN · MAKE A NOTE</text>
  </svg>;
}

function NowPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="grid gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Now · The present tense</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Life,<br/><em className="font-normal text-muted-foreground">currently.</em></h1></div>
        <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A snapshot of what has my attention in this chapter.</p>
      </motion.header>
      <section className="my-8 overflow-hidden border border-[#8b9a7d]/40 bg-[#303b32] sm:my-12"><div className="aspect-[16/6] min-h-[190px]"><FieldIllustration/></div><div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-[#e8dfcd]"><span className="text-[9px] uppercase tracking-[.22em]">Field journal / Entry 01</span><span className="text-[9px] uppercase tracking-[.18em] text-[#c4b89e]">A living note · Updated as life changes</span></div></section>
      <section className="py-4 sm:py-8"><div className="mb-7 flex items-center gap-3"><Compass className="h-4 w-4 text-[color:var(--royal)]"/><div><p className="text-[9px] uppercase tracking-[.2em] text-[color:var(--royal)]">Current coordinates</p><h2 className="mt-1 font-display text-3xl">Where the hours go.</h2></div></div>
        <div className="grid gap-3 md:grid-cols-2">{items.map((it,i)=>{const Icon=it.icon;return <motion.article key={it.label} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.08}} className="group grid min-h-[190px] grid-cols-[55px_1fr] gap-4 border border-border bg-[color:var(--surface)] p-5 transition-transform hover:-translate-y-1 sm:p-7"><div className="flex flex-col items-center justify-between border-r border-border pr-3"><span className="font-mono text-[9px] text-[color:var(--royal)]">{it.number}</span><Icon className="h-5 w-5 text-[color:var(--royal)]"/><span className="h-7 w-px bg-border"/></div><div className="flex flex-col justify-center"><p className="text-[9px] uppercase tracking-[.18em] text-muted-foreground">{it.tag}</p><h3 className="mt-2 font-display text-2xl">{it.label}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{it.body}</p></div></motion.article>})}</div>
      </section>
      <p className="flex items-center gap-2 border-t border-border pt-6 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground"><ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--royal)]"/> A small, honest corner of the internet.</p>
    </main>
  </SiteChrome>;
}
