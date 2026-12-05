import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, Lightbulb, PenLine } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/writing")({
  head: () => ({ meta: [
    { title: "Writing — Vivek Vishal" },
    { name: "description", content: "Essays and notes by Vivek Vishal on markets, mutual funds, investing, strategy and ideas worth thinking about." },
    { property: "og:title", content: "Writing — Vivek Vishal" },
    { property: "og:description", content: "A considered collection of essays, notes and observations." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/writing" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/writing" }] }),
  component: WritingPage,
});

const themes = [
  { number: "01", icon: ChartNoAxesCombined, title: "Markets & money", kicker: "Research · Context · Perspective", description: "The behaviour of markets, the business behind a stock, mutual funds and the decisions investors have to make.", question: "What is the market really pricing in?", colour: "#6e4032", code: "FIELD NOTES / 01" },
  { number: "02", icon: Lightbulb, title: "Strategy & systems", kicker: "Business · People · Decisions", description: "How organisations compete, why systems succeed or fail, and the ideas that make complicated things easier to understand.", question: "Why do good businesses lose their way?", colour: "#394b43", code: "FIELD NOTES / 02" },
  { number: "03", icon: BookOpen, title: "Notes from the margins", kicker: "Reading · Curiosity · Reflection", description: "Observations from reading, learning and everyday life — the smaller questions that often lead to more interesting ones.", question: "What deserves a second look?", colour: "#8b7049", code: "FIELD NOTES / 03" },
];

function WritingPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="relative overflow-hidden border-b border-[#9a7b51]/35 pb-9 pt-28 sm:pt-36">
        <div className="grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-end">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#a17c4c]">The writing room · Volume I</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.82] tracking-[-.075em]">A room for<br/><em className="font-normal text-[#a17c4c]">thought.</em></h1></div>
          <p className="max-w-md border-l border-[#a17c4c]/60 pl-5 font-display text-xl leading-[1.4] text-muted-foreground sm:text-2xl">Some ideas arrive quietly. The best ones ask us to stay a little longer.</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#9a7b51]/25 pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[.2em] text-muted-foreground">A journal of considered ideas</span>
          <nav aria-label="Writing subjects" className="flex flex-wrap gap-2">{themes.map(t=><a key={t.number} href={`#folio-${t.number}`} className="border border-[#9a7b51]/35 px-3 py-2 text-[9px] uppercase tracking-[.15em] text-muted-foreground transition-colors hover:border-[#a17c4c] hover:text-[#a17c4c]">{t.number} / {t.title}</a>)}</nav>
        </div>
      </motion.header>

      <section className="relative my-8 overflow-hidden border border-[#9a7b51]/40 bg-[#292b24] shadow-[0_24px_65px_-40px_rgba(0,0,0,.65)] sm:my-12">
        <img src="https://images.unsplash.com/photo-1455390582262-044c8427e7d4?auto=format&fit=crop&w=2200&q=88" alt="A writer's desk with an open notebook and pen in warm natural light" className="absolute inset-0 h-full w-full object-cover" loading="lazy"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1d211d]/90 via-[#1d211d]/55 to-transparent"/>
        <div className="relative flex min-h-[310px] max-w-xl flex-col justify-end p-6 text-[#f2e6d1] sm:min-h-[370px] sm:p-10 lg:p-14"><PenLine className="mb-auto h-6 w-6 text-[#d2b17b]"/><p className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#d2b17b]">The private library / Open shelves</p><h2 className="mt-3 font-display text-3xl leading-[1.05] tracking-[-.04em] sm:text-5xl">Read slowly.<br/><em>Think deeply.</em></h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#e2d6c4]/80">A growing notebook on markets, organisations, strategy and the questions that keep returning.</p></div>
      </section>

      <section className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#9a7b51]/35 pb-4">
        <div><p className="text-[9px] font-semibold uppercase tracking-[.22em] text-[#a17c4c]">The folios</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em] sm:text-4xl">Three lines of inquiry.</h2></div>
        <p className="max-w-xs text-xs leading-5 text-muted-foreground">A horizontal reading table. Scroll sideways to move between subjects.</p>
      </section>

      <div className="writing-folio-rail -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-8 sm:-mx-8 sm:px-8 lg:-mx-14 lg:px-14" aria-label="Writing subject folios">
        {themes.map((theme,i)=>{const Icon=theme.icon;return <motion.article id={`folio-${theme.number}`} key={theme.number} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:i*.08}} className="group relative flex min-h-[390px] w-[min(82vw,470px)] shrink-0 snap-start flex-col justify-between overflow-hidden border border-[#9a7b51]/35 bg-[color:var(--surface)] p-6 sm:min-h-[440px] sm:p-8">
          <div className="absolute inset-x-0 top-0 h-1" style={{backgroundColor:theme.colour}}/>
          <div className="flex items-center justify-between"><span className="font-mono text-[9px] tracking-[.2em] text-muted-foreground">{theme.code}</span><span className="grid h-11 w-11 place-items-center rounded-full border border-[#9a7b51]/35" style={{color:theme.colour}}><Icon className="h-5 w-5"/></span></div>
          <div className="py-8"><p className="text-[9px] font-semibold uppercase tracking-[.2em]" style={{color:theme.colour}}>{theme.kicker}</p><h3 className="mt-4 max-w-sm font-display text-4xl leading-[.98] tracking-[-.05em] sm:text-5xl">{theme.title}</h3><p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">{theme.description}</p></div>
          <div className="border-t border-[#9a7b51]/30 pt-5"><p className="font-display text-lg italic text-muted-foreground">“{theme.question}”</p><div className="mt-5 flex items-center justify-between"><span className="text-[9px] uppercase tracking-[.17em] text-muted-foreground">Essays in preparation</span><ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" style={{color:theme.colour}}/></div></div>
        </motion.article>})}
      </div>
      <div className="flex items-center justify-between border-t border-[#9a7b51]/30 pt-5"><p className="font-display text-2xl italic text-muted-foreground">“Clarity first. Frequency second.”</p><a href="/library" className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#a17c4c]">Visit the library <ArrowDownRight className="h-4 w-4"/></a></div>
      <p className="mt-3 max-w-2xl text-xs leading-6 text-muted-foreground">This space will grow at the pace of considered work, not a content calendar. The folios are subject areas, not published articles; individual essays will appear here when they are ready.</p>
    </main>
  </SiteChrome>;
}
