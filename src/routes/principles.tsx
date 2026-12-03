import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Compass, Feather, Scale } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

const principles = [
  { n: "01", title: "Know the product before you speak to it.", body: "Read the factsheet, the commentary, the annual report. Opinions held without the reading behind them don't age well.", mark: "Read" },
  { n: "02", title: "Prefer clarity over cleverness.", body: "Simple language, honest framing. If a point needs jargon to hold together, it usually doesn't hold together.", mark: "Explain" },
  { n: "03", title: "Long horizons over loud takes.", body: "Most of what matters — in markets, in careers, in writing — compounds quietly over years. Act accordingly.", mark: "Compound" },
  { n: "04", title: "Be useful to the person in front of you.", body: "Distributor, advisor, colleague, reader. If the work doesn't help someone specific do their job better, it's decoration.", mark: "Serve" },
  { n: "05", title: "Keep opinions revisable.", body: "Hold views strongly enough to act, loosely enough to update. The market rarely rewards ego.", mark: "Update" },
  { n: "06", title: "Publish when it's ready, not when it's due.", body: "This site has no cadence. Things go up when they're finished — and not before.", mark: "Finish" },
];

export const Route = createFileRoute("/principles")({
  head: () => ({ meta: [
    { title: "Principles — Vivek Vishal" },
    { name: "description", content: "How Vivek Vishal tries to think and work — a short set of principles kept honest and revised over time." },
    { property: "og:title", content: "Principles — Vivek Vishal" },
    { property: "og:description", content: "A short set of principles on how I try to think, work and hold opinions." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/principles" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/principles" }] }),
  component: PrinciplesPage,
});

function ManifestoArt() {
 return <svg viewBox="0 0 1000 340" className="h-full w-full" role="img" aria-label="Abstract manifesto artwork with compass and editorial lines">
  <defs><linearGradient id="manifesto-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#34453d"/><stop offset="1" stopColor="#1b2420"/></linearGradient></defs>
  <rect width="1000" height="340" fill="url(#manifesto-bg)"/><circle cx="760" cy="165" r="125" fill="none" stroke="#c7aa7c" strokeOpacity=".3" strokeWidth="1"/><circle cx="760" cy="165" r="92" fill="none" stroke="#c7aa7c" strokeOpacity=".55" strokeWidth="2"/><path d="M760 40V290M635 165H885M672 77 848 253M848 77 672 253" stroke="#c7aa7c" strokeOpacity=".3"/><path d="M760 78 786 165 760 145 734 165Z" fill="#d7bd91"/><path d="M55 65H440M55 90H340M55 115H395" stroke="#e9e1d2" strokeOpacity=".25" strokeWidth="3"/><text x="55" y="210" fill="#f1e8d8" fontSize="44" fontFamily="serif" fontStyle="italic">A working philosophy.</text><text x="58" y="250" fill="#c7b99e" fontSize="12" letterSpacing="5">DIRECTION · JUDGEMENT · PRACTICE</text>
 </svg>;
}

function PrinciplesPage() {
 return <SiteChrome>
  <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
   <motion.header initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="grid gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
    <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Principles · A working philosophy</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">The way<br/><em className="font-normal text-muted-foreground">I work.</em></h1></div>
    <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">Standards for the work. Reminders for the person doing it.</p>
   </motion.header>
   <section className="my-8 overflow-hidden border border-[#9a8b6b]/40 bg-[#1b2420] sm:my-12"><div className="aspect-[16/5] min-h-[180px]"><ManifestoArt/></div></section>
   <section className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
    <aside className="h-fit border border-border bg-[color:var(--surface)] p-6 sm:sticky sm:top-28"><Compass className="h-5 w-5 text-[color:var(--royal)]"/><p className="mt-5 text-[9px] uppercase tracking-[.2em] text-muted-foreground">The compass</p><p className="mt-2 font-display text-3xl leading-tight">Direction over noise.</p><p className="mt-3 text-sm leading-6 text-muted-foreground">Not rules for other people. A set of ideas to return to, question and revise as experience accumulates.</p><div className="mt-6 flex items-center gap-3 text-[9px] uppercase tracking-[.16em] text-muted-foreground"><Feather className="h-4 w-4"/> A personal standard</div></aside>
    <ol className="border-l border-t border-border">{principles.map((p,i)=><motion.li key={p.n} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.55,delay:i*.07}} className="grid gap-4 border-b border-r border-border p-5 sm:grid-cols-[4rem_1fr] sm:p-7"><div className="flex items-center gap-3 sm:flex-col sm:items-start"><span className="font-display text-2xl italic text-[color:var(--royal)]">{p.n}</span><span className="text-[8px] font-semibold uppercase tracking-[.2em] text-muted-foreground">{p.mark}</span></div><div><h2 className="max-w-xl font-display text-2xl leading-[1.12] sm:text-3xl">{p.title}</h2><p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{p.body}</p></div></motion.li>)}</ol>
   </section>
   <section className="mt-10 border-y border-border py-8 sm:py-10"><div className="flex items-center gap-3"><Scale className="h-5 w-5 text-[color:var(--royal)]"/><p className="text-[9px] uppercase tracking-[.2em] text-muted-foreground">A final reminder</p></div><p className="mt-4 max-w-4xl font-display text-3xl leading-[1.2] sm:text-4xl">Keep opinions revisable. Especially when the evidence changes.</p></section>
  </main>
 </SiteChrome>;
}
