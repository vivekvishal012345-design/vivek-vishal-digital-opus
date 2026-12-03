import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Bookmark, LibraryBig, Search } from "lucide-react";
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
  { no: "01", title: "Markets & investing", note: "How capital moves, how businesses compound, and how investors make decisions.", icon: LibraryBig, colour: "#76513d" },
  { no: "02", title: "Business & strategy", note: "The choices, systems and competitive advantages behind enduring organisations.", icon: Bookmark, colour: "#42564b" },
  { no: "03", title: "People & perspective", note: "Behaviour, biography, history and the ideas that change how we see the world.", icon: BookOpen, colour: "#9a8057" },
];

function LibraryPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="grid gap-8 border-b border-[#9a7b51]/40 pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#a17c4c]">The library · A reading life</p><h1 className="mt-6 font-display text-[clamp(4rem,10vw,8.5rem)] leading-[.82] tracking-[-.075em]">Books<br/><em className="font-normal text-muted-foreground">that stay.</em></h1></div>
        <p className="max-w-lg border-l border-[#a17c4c]/60 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A shelf is a record of the questions we keep asking.</p>
      </motion.header>
      <section className="relative my-8 overflow-hidden border border-[#a17c4c]/45 bg-[#242822] shadow-[0_25px_70px_-40px_rgba(0,0,0,.8)] sm:my-12">
        <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2200&q=88" alt="A warmly lit library with tall wooden bookshelves" className="absolute inset-0 h-full w-full object-cover" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-r from-[#191d19]/90 via-[#191d19]/48 to-[#191d19]/12"/>
        <div className="relative flex min-h-[300px] max-w-xl flex-col justify-end p-6 text-[#f1e6d2] sm:min-h-[390px] sm:p-10 lg:p-14"><LibraryBig className="mb-auto h-6 w-6 text-[#d7b77f]"/><p className="text-[9px] uppercase tracking-[.25em] text-[#d7b77f]">The reading room / Catalogue 001</p><h2 className="mt-3 font-display text-4xl leading-[1.02] sm:text-5xl">A place to<br/><em>return to.</em></h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#e2d6c4]/80">Not a race to finish more books. A considered collection, built one meaningful entry at a time.</p></div>
      </section>
      <section className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
        <aside className="h-fit overflow-hidden border border-[#9a7b51]/40 bg-[#e9dfca] text-[#43372b] shadow-[5px_6px_0_rgba(116,87,54,.12)]">
          <div className="relative h-36 overflow-hidden sm:h-44"><img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85" alt="Open book resting on a reading table" className="h-full w-full object-cover" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-t from-[#2c241c]/55 to-transparent"/><span className="absolute bottom-3 left-4 font-mono text-[8px] uppercase tracking-[.2em] text-white">Reading room detail</span></div>
          <div className="p-5 sm:p-7"><div className="flex items-center justify-between"><p className="font-mono text-[9px] uppercase tracking-[.2em] text-[#92734a]">Card catalogue</p><Search className="h-4 w-4"/></div><div className="my-5 border-y border-[#92734a]/40 py-5"><p className="font-display text-3xl italic">The index</p><p className="mt-2 text-xs leading-5 text-[#6f604d]">Three shelves of curiosity. Individual titles will be added with genuine reading notes.</p></div>
          <div className="space-y-3 font-mono text-[9px] uppercase tracking-[.14em] text-[#6f604d]"><p className="flex justify-between"><span>Collection</span><span>In progress</span></p><p className="flex justify-between"><span>Method</span><span>Read · Reflect</span></p><p className="flex justify-between"><span>Standard</span><span>Substance first</span></p></div></div>
        </aside>
        <div><div className="mb-5 flex items-end justify-between border-b border-[#9a7b51]/35 pb-4"><div><p className="text-[9px] font-semibold uppercase tracking-[.22em] text-[#a17c4c]">The shelves</p><h2 className="mt-2 font-display text-3xl">Browse by subject.</h2></div><span className="hidden font-mono text-[9px] text-muted-foreground sm:block">INDEX / 03</span></div>
          <div className="space-y-3">{shelves.map((s,i)=>{const Icon=s.icon;return <motion.article key={s.no} initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:i*.1}} className="grid gap-4 border border-[#9a7b51]/35 bg-[color:var(--surface)] p-4 sm:grid-cols-[86px_1fr] sm:p-5">
            <div className="flex min-h-[130px] flex-col items-center justify-between py-3 text-[#f3e8d5] shadow-inner" style={{backgroundColor:s.colour}}><span className="font-mono text-[9px]">{s.no}</span><Icon className="h-5 w-5"/><span className="text-[8px] uppercase tracking-[.18em]" style={{writingMode:"vertical-rl"}}>Collected works</span></div>
            <div className="flex flex-col justify-center"><h3 className="font-display text-2xl">{s.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{s.note}</p><p className="mt-4 text-[9px] uppercase tracking-[.16em] text-[#a17c4c]">Shelf {s.no} · Reading notes in preparation</p></div>
          </motion.article>})}</div>
        </div>
      </section>
      <p className="mt-10 border-t border-[#9a7b51]/35 pt-6 font-display text-2xl italic text-muted-foreground">“A good book leaves the mind rearranged.”</p>
    </main>
  </SiteChrome>;
}
