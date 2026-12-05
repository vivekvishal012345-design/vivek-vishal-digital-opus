import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Bookmark, LibraryBig, Search, ArrowUpRight, X } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/library")({
  head: () => ({ meta: [
    { title: "Library — Vivek Vishal" },
    { name: "description", content: "A slowly built library of books and ideas." },
    { property: "og:title", content: "Library — Vivek Vishal" },
    { property: "og:description", content: "Books worth returning to, and the ideas they leave behind." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/library" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/library" }] }),
  component: LibraryPage,
});

const shelves = [
  { no: "01", title: "Markets & investing", note: "How capital moves, how businesses compound, and how investors make decisions.", icon: LibraryBig, colour: "#76513d", tag: "Capital" },
  { no: "02", title: "Business & strategy", note: "The choices, systems and competitive advantages behind enduring organisations.", icon: Bookmark, colour: "#42564b", tag: "Enterprise" },
  { no: "03", title: "People & perspective", note: "Behaviour, biography, history and the ideas that change how we see the world.", icon: BookOpen, colour: "#9a8057", tag: "Human nature" },
];

function LibraryPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("All shelves");
  const filtered = useMemo(() => shelves.filter(s => (selected === "All shelves" || s.title === selected) && `${s.title} ${s.note} ${s.tag}`.toLowerCase().includes(query.toLowerCase())), [query, selected]);
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="grid gap-8 border-b border-[#9a7b51]/40 pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#a17c4c]">The library · A reading life</p><h1 className="mt-6 font-display text-[clamp(4rem,10vw,8.5rem)] leading-[.82] tracking-[-.075em]">Books<br/><em className="font-normal text-muted-foreground">that stay.</em></h1></div>
        <p className="max-w-lg border-l border-[#a17c4c]/60 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A shelf is a record of the questions we keep asking.</p>
      </motion.header>

      <section className="relative my-8 overflow-hidden border border-[#a17c4c]/45 bg-[#242822] shadow-[0_25px_70px_-40px_rgba(0,0,0,.8)] sm:my-12">
        <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2200&q=88" alt="A warmly lit library with tall wooden bookshelves" className="absolute inset-0 h-full w-full object-cover" loading="lazy"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#191d19]/90 via-[#191d19]/48 to-[#191d19]/12"/>
        <div className="relative flex min-h-[300px] max-w-xl flex-col justify-end p-6 text-[#f1e6d2] sm:min-h-[390px] sm:p-10 lg:p-14"><LibraryBig className="mb-auto h-6 w-6 text-[#d7b77f]"/><p className="text-[9px] uppercase tracking-[.25em] text-[#d7b77f]">The reading room / Catalogue 001</p><h2 className="mt-3 font-display text-4xl leading-[1.02] sm:text-5xl">A place to<br/><em>return to.</em></h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#e2d6c4]/80">Not a race to finish more books. A considered collection, built one meaningful entry at a time.</p></div>
      </section>

      <section className="mb-7 grid gap-5 border-b border-[#9a7b51]/35 pb-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div><p className="text-[9px] font-semibold uppercase tracking-[.22em] text-[#a17c4c]">The stacks</p><h2 className="mt-2 font-display text-3xl sm:text-4xl">Browse the collection.</h2><p className="mt-2 text-xs text-muted-foreground">Three subject shelves · Scroll sideways to explore</p></div>
        <div className="relative w-full sm:w-[310px]"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#92734a]"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search subjects or ideas" aria-label="Search library shelves" className="h-11 w-full border border-[#9a7b51]/45 bg-[color:var(--surface)] pl-10 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-[#a17c4c]"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="h-4 w-4"/></button>}</div>
      </section>

      <div className="mb-5 flex flex-wrap gap-2" aria-label="Filter library shelves">
        {["All shelves", ...shelves.map(s=>s.title)].map(item=><button key={item} type="button" onClick={()=>setSelected(item)} aria-pressed={selected===item} className={`border px-3 py-2 text-[9px] font-semibold uppercase tracking-[.14em] transition-colors ${selected===item?"border-[#6e5b43] bg-[#6e5b43] text-[#fff8ed]":"border-[#9a7b51]/35 text-muted-foreground hover:border-[#a17c4c]"}`}>{item}</button>)}
      </div>

      <div className="library-shelf-rail -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-8 sm:-mx-8 sm:px-8 lg:-mx-14 lg:px-14" aria-label="Horizontal bookshelf">
        {filtered.map((s,i)=>{const Icon=s.icon;return <motion.article key={s.no} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.08}} className="group flex min-h-[390px] w-[min(82vw,430px)] shrink-0 snap-start flex-col overflow-hidden border border-[#9a7b51]/35 bg-[color:var(--surface)] shadow-[0_16px_45px_-35px_rgba(0,0,0,.5)] sm:min-h-[430px]">
          <div className="relative flex h-20 items-center justify-between px-5 text-[#f3e8d5]" style={{backgroundColor:s.colour}}><span className="font-mono text-[9px] tracking-[.2em]">SHELF / {s.no}</span><Icon className="h-5 w-5"/><span className="absolute bottom-0 left-5 right-5 h-px bg-white/30"/></div>
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7"><div><p className="text-[9px] font-semibold uppercase tracking-[.2em]" style={{color:s.colour}}>{s.tag} · Collected works</p><h3 className="mt-4 font-display text-3xl leading-[1.02] tracking-[-.04em] sm:text-4xl">{s.title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{s.note}</p></div><div className="mt-8 border-t border-[#9a7b51]/30 pt-4"><div className="flex items-center justify-between"><span className="text-[9px] uppercase tracking-[.16em] text-muted-foreground">Reading notes in preparation</span><ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" style={{color:s.colour}}/></div><div className="mt-4 flex gap-1.5" aria-hidden="true"><span className="h-1 flex-1" style={{backgroundColor:s.colour}}/><span className="h-1 flex-1 bg-[#9a7b51]/20"/><span className="h-1 flex-1 bg-[#9a7b51]/20"/></div></div></div>
        </motion.article>})}
        {filtered.length===0&&<div className="w-full border border-dashed border-[#9a7b51]/45 px-6 py-12 text-center"><p className="font-display text-2xl">No shelf found.</p><p className="mt-2 text-sm text-muted-foreground">Try another subject or clear the search.</p><button type="button" onClick={()=>{setQuery("");setSelected("All shelves");}} className="mt-5 text-[9px] font-semibold uppercase tracking-[.16em] text-[#a17c4c] underline underline-offset-4">Reset catalogue</button></div>}
      </div>

      <section className="grid gap-6 border-t border-[#9a7b51]/35 pt-6 sm:grid-cols-[.7fr_1.3fr]"><div><p className="font-mono text-[9px] uppercase tracking-[.2em] text-[#a17c4c]">A note from the librarian</p><h2 className="mt-2 font-display text-2xl italic">Substance before shelf-space.</h2></div><p className="max-w-2xl text-xs leading-6 text-muted-foreground">This catalogue currently organises subjects, not a list of books I have read. Titles and personal reading notes will be added only when they are genuine. The collection should become useful before it becomes large.</p></section>
    </main>
  </SiteChrome>;
}
