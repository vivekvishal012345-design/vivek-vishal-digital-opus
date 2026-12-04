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
  { title: "The quiet geometry of a city", category: "Places", caption: "Architecture, edges and the rhythm of streets.", tone: ["#c7b8a3","#46504a"], scene: "city", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=88" },
  { title: "Where the light settles", category: "Light", caption: "A study in shadow, warmth and the last hour of the day.", tone: ["#d6a77d","#735044"], scene: "sun", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=88" },
  { title: "Details worth keeping", category: "Details", caption: "Small things that ask for a second look.", tone: ["#a6b3a0","#394b42"], scene: "still", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1800&q=88" },
];
const filters = ["All frames", "Places", "Light", "Details"];

function ExhibitArt({ image, title }: { image: string; title: string }) {
  return <img src={image} alt={title} className="h-full w-full object-cover" loading="lazy"/>;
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
            <AnimatePresence mode="wait"><motion.div key={selected.scene} initial={{opacity:0,scale:1.035}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.985}} transition={{duration:.45}} className="absolute inset-0"><ExhibitArt image={selected.image} title={selected.title}/></motion.div></AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 to-transparent p-5 text-white sm:p-8"><div><p className="text-[9px] uppercase tracking-[.24em] text-white/70">{selected.category} / Curated visual reference</p><h2 className="mt-2 font-display text-2xl sm:text-4xl">{selected.title}</h2><p className="mt-2 max-w-lg text-xs leading-5 text-white/75">{selected.caption}</p></div><span className="hidden text-right text-[9px] uppercase tracking-[.16em] text-white/65 sm:block">Editorial<br/>reference image</span></div>
          </div>
          <div className="mt-4 flex items-center justify-between text-white"><span className="text-[9px] uppercase tracking-[.2em] text-white/55">An evolving collection</span><div className="flex gap-2"><button type="button" onClick={()=>move(-1)} aria-label="Previous photograph" className="grid h-11 w-11 place-items-center border border-white/35 transition-colors hover:bg-white hover:text-[#171c19]"><ArrowLeft className="h-4 w-4"/></button><button type="button" onClick={()=>move(1)} aria-label="Next photograph" className="grid h-11 w-11 place-items-center border border-white/35 transition-colors hover:bg-white hover:text-[#171c19]"><ArrowRight className="h-4 w-4"/></button></div></div>
        </div>
        <div className="gallery-rail-wrap"><p className="mb-3 text-[9px] uppercase tracking-[.2em] text-muted-foreground">Contact sheet · swipe or scroll sideways</p><div className="gallery-rail">{visible.map((item)=><button type="button" key={item.index} onClick={()=>setActive(item.index)} aria-pressed={active===item.index} className={`group flex items-center gap-3 border p-3 text-left transition-all ${active===item.index?"border-[color:var(--royal)] bg-[color:var(--surface)]":"border-border hover:border-[color:var(--royal)]"}`}><span className="h-14 w-20 shrink-0 overflow-hidden"><ExhibitArt image={item.image} title={item.title}/></span><span><span className="block text-[9px] uppercase tracking-[.17em] text-muted-foreground">{item.category} / 0{item.index+1}</span><span className="mt-1 block font-display text-base">{item.title}</span></span></button>)}</div></div>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><Images className="h-4 w-4 text-[color:var(--royal)]"/><p className="text-sm text-muted-foreground">These are editorial reference photographs, not personal archive images. Your own photographs can take their place whenever you are ready.</p></div><span className="text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground">No invented memories · No stock pretending to be personal</span></section>
    </main>
  </SiteChrome>;
}
