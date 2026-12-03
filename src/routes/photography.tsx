import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Aperture, ArrowLeft, ArrowRight, Camera, Images } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/photography")({
  head: () => ({ meta: [
    { title: "Photography — Vivek Vishal" },
    { name: "description", content: "A visual journal by Vivek Vishal — travel, cities and everyday scenes." },
    { property: "og:title", content: "Photography — Vivek Vishal" },
    { property: "og:description", content: "A visual journal of places, details and passing moments." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/photography" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/photography" }] }),
  component: PhotographyPage,
});

const exhibits = [
  { title: "The quiet geometry of a city", category: "Places", caption: "Architecture, edges and the rhythm of streets.", tone: ["#c7b8a3","#46504a"], scene: "city" },
  { title: "Where the light settles", category: "Light", caption: "A study in shadow, warmth and the last hour of the day.", tone: ["#d6a77d","#735044"], scene: "sun" },
  { title: "Details worth keeping", category: "Details", caption: "Small things that ask for a second look.", tone: ["#a6b3a0","#394b42"], scene: "still" },
];
const filters = ["All frames", "Places", "Light", "Details"];

function ExhibitArt({ scene, tone }: { scene: string; tone: string[] }) {
  return <svg viewBox="0 0 900 620" className="h-full w-full" role="img" aria-label="Illustrated gallery artwork placeholder">
    <defs><linearGradient id="exhibit-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor={tone[0]}/><stop offset="1" stopColor={tone[1]}/></linearGradient></defs>
    <rect width="900" height="620" fill="url(#exhibit-sky)"/>
    {scene === "city" ? <g><circle cx="700" cy="140" r="90" fill="#e8d5b5" opacity=".65"/><path d="M0 450V260H130V450M150 450V160H300V450M320 450V230H470V450M490 450V120H650V450M670 450V250H820V450M840 450V200H900V450" fill="#25332f" opacity=".88"/><path d="M0 450 900 450 900 620 0 620Z" fill="#b9a58d"/><path d="M450 450 250 620M450 450 650 620" stroke="#e7d9c5" strokeWidth="5" opacity=".7"/><g fill="#d9c4a4" opacity=".7">{Array.from({length:18},(_,i)=><rect key={i} x={175+(i%3)*42} y={205+Math.floor(i/3)*38} width="16" height="23"/> )}</g></g> : scene === "sun" ? <g><circle cx="450" cy="240" r="145" fill="#f4d5a4"/><path d="M0 430Q180 330 360 420T900 400V620H0Z" fill="#514a3d"/><path d="M0 500Q200 430 420 500T900 480V620H0Z" fill="#283b35"/><path d="M450 380 370 620H530Z" fill="#e9c99d" opacity=".55"/><path d="M0 0H900V620H0Z" fill="#2c2825" opacity=".12"/></g> : <g><path d="M0 470Q160 390 310 470T620 460T900 420V620H0Z" fill="#293d35"/><path d="M140 0Q300 160 230 360T300 620" fill="none" stroke="#e1d0b6" strokeWidth="80" opacity=".35"/><circle cx="650" cy="270" r="130" fill="#d6c4a3" opacity=".8"/><path d="M590 270Q650 180 710 270Q650 360 590 270Z" fill="#586a58"/><path d="M650 140V400M520 270H780" stroke="#394b42" strokeWidth="3" opacity=".65"/></g>}
    <path d="M32 32H868V588H32Z" fill="none" stroke="#f7eee0" strokeOpacity=".5" strokeWidth="2"/>
    <text x="54" y="565" fill="#fff7eb" fontSize="13" letterSpacing="5">A STUDY IN NOTICING / PLACEHOLDER</text>
  </svg>;
}

function PhotographyPage() {
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState("All frames");
  const visible = exhibits.map((item, index) => ({...item,index})).filter(item => filter === "All frames" || item.category === filter);
  const current = visible.findIndex(item => item.index === active);
  const move = (direction: number) => setActive(visible[(current + direction + visible.length) % visible.length].index);
  const selected = exhibits[active];
  return <SiteChrome>
    <main className="mx-auto max-w-[1380px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="grid gap-8 border-b border-border pb-8 pt-28 sm:pt-36 lg:grid-cols-[1fr_auto] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Photography · The exhibition</p><h1 className="mt-5 font-display text-[clamp(3.7rem,9vw,8rem)] leading-[.82] tracking-[-.075em]">The art of<br/><em className="font-normal text-muted-foreground">noticing.</em></h1></div>
        <p className="max-w-sm border-l border-[color:var(--royal)]/50 pl-5 font-display text-xl leading-[1.35] sm:text-2xl">A visual journal of places, passing light and the details easy to walk past.</p>
      </motion.header>
      <section className="py-8 sm:py-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-3"><Aperture className="h-4 w-4 text-[color:var(--royal)]"/><span className="text-[9px] font-semibold uppercase tracking-[.22em] text-muted-foreground">Curated frames / {String(active+1).padStart(2,"0")} of {String(exhibits.length).padStart(2,"0")}</span></div><div className="flex flex-wrap gap-2" aria-label="Filter gallery">{filters.map(item=><button key={item} type="button" onClick={()=>{setFilter(item);const next=exhibits.findIndex(e=>item==="All frames"||e.category===item);setActive(next<0?0:next);}} aria-pressed={filter===item} className={`border px-3 py-2 text-[9px] font-semibold uppercase tracking-[.13em] transition-colors ${filter===item?"border-[color:var(--royal)] bg-[color:var(--royal)] text-white":"border-border text-muted-foreground hover:border-[color:var(--royal)]"}`}>{item}</button>)}</div></div>
        <div className="relative bg-[#171c19] p-3 sm:p-5 lg:p-7">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#39433d] sm:aspect-[16/10] lg:aspect-[16/9]">
            <AnimatePresence mode="wait"><motion.div key={selected.scene} initial={{opacity:0,scale:1.035}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.985}} transition={{duration:.45}} className="absolute inset-0"><ExhibitArt scene={selected.scene} tone={selected.tone}/></motion.div></AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 to-transparent p-5 text-white sm:p-8"><div><p className="text-[9px] uppercase tracking-[.24em] text-white/70">{selected.category} / Illustration placeholder</p><h2 className="mt-2 font-display text-2xl sm:text-4xl">{selected.title}</h2><p className="mt-2 max-w-lg text-xs leading-5 text-white/75">{selected.caption}</p></div><span className="hidden text-right text-[9px] uppercase tracking-[.16em] text-white/65 sm:block">Replace with<br/>your original frame</span></div>
          </div>
          <div className="mt-4 flex items-center justify-between text-white"><span className="text-[9px] uppercase tracking-[.2em] text-white/55">An evolving collection</span><div className="flex gap-2"><button type="button" onClick={()=>move(-1)} aria-label="Previous photograph" className="grid h-11 w-11 place-items-center border border-white/35 transition-colors hover:bg-white hover:text-[#171c19]"><ArrowLeft className="h-4 w-4"/></button><button type="button" onClick={()=>move(1)} aria-label="Next photograph" className="grid h-11 w-11 place-items-center border border-white/35 transition-colors hover:bg-white hover:text-[#171c19]"><ArrowRight className="h-4 w-4"/></button></div></div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">{visible.map((item)=><button type="button" key={item.index} onClick={()=>setActive(item.index)} aria-pressed={active===item.index} className={`group flex items-center gap-3 border p-3 text-left transition-all ${active===item.index?"border-[color:var(--royal)] bg-[color:var(--surface)]":"border-border hover:border-[color:var(--royal)]"}`}><span className="h-14 w-20 shrink-0 overflow-hidden"><ExhibitArt scene={item.scene} tone={item.tone}/></span><span><span className="block text-[9px] uppercase tracking-[.17em] text-muted-foreground">{item.category} / 0{item.index+1}</span><span className="mt-1 block font-display text-base">{item.title}</span></span></button>)}</div>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><Images className="h-4 w-4 text-[color:var(--royal)]"/><p className="text-sm text-muted-foreground">These are custom illustrations, not photographs. Your original images can replace each framed artwork when ready.</p></div><span className="text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground">No invented memories · No stock pretending to be personal</span></section>
    </main>
  </SiteChrome>;
}
