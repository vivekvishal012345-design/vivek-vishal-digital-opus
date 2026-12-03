import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Bookmark, LibraryBig } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "Library — Vivek Vishal" },
      { name: "description", content: "A slowly built library of books Vivek Vishal returns to, with reflections on why they stay." },
      { property: "og:title", content: "Library — Vivek Vishal" },
      { property: "og:description", content: "Books worth returning to, and the ideas they leave behind." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/library" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/library" }],
  }),
  component: LibraryPage,
});

const shelves = [
  { no: "01", title: "Markets & investing", note: "How capital moves, how businesses compound, and how investors make decisions.", icon: LibraryBig },
  { no: "02", title: "Business & strategy", note: "The choices, systems and competitive advantages behind enduring organisations.", icon: Bookmark },
  { no: "03", title: "People & perspective", note: "Behaviour, biography, history and the ideas that change how we see the world.", icon: BookOpen },
];

function LibraryPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
        <motion.header initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[color:var(--royal)] opacity-[0.08] blur-[110px]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--royal)]">The library · A reading life</p>
              <h1 className="mt-6 font-display text-[clamp(4rem,10vw,8.5rem)] leading-[.82] tracking-[-.075em]">Books<br /><em className="font-normal text-muted-foreground">that stay.</em></h1>
            </div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7">
              <p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">A shelf is a record of the questions we keep asking.</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">Not a race to finish more books. A considered collection of reading that has shaped my thinking, challenged an assumption or earned a second visit.</p>
            </div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-border pt-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground sm:mt-16">
            <span>Collected slowly</span><span>Read · Reflected · Remembered</span>
          </div>
        </motion.header>

        <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65 }} className="py-10 sm:py-14">
          <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The shelves</p>
          <h2 className="mt-2 font-display text-3xl tracking-[-.045em] sm:text-4xl">A few ways into the collection.</h2>
          <div className="mt-7 grid border-l border-t border-border md:grid-cols-3">
            {shelves.map((s) => {
              const Icon = s.icon;
              return <motion.article key={s.no} data-shelf-index={s.no} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: Number(s.no) * 0.09 }} whileHover={{ y: -5 }} className="flex min-h-[250px] flex-col border-b border-r border-border p-6 sm:p-8">
                <div className="flex items-center justify-between"><span className="text-[10px] font-semibold tracking-[.18em] text-[color:var(--royal)]">{s.no}</span><Icon className="h-5 w-5 text-[color:var(--royal)]" /></div>
                <div className="mt-auto pt-12"><h3 className="font-display text-2xl tracking-[-.035em]">{s.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{s.note}</p></div>
              </motion.article>;
            })}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65 }} className="grid gap-6 border-y border-border py-8 sm:grid-cols-[.65fr_1.35fr] sm:py-10">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">Reading notes</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em]">The books themselves.</h2></div>
          <div className="max-w-2xl">
            <p className="text-sm leading-7 text-muted-foreground">This shelf is being curated. I would rather add a book with a genuine note than fill the page with titles for appearance. Individual entries will include what stayed with me, what I questioned and who might find the book useful.</p>
            <p className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.17em] text-[color:var(--royal)]"><span className="h-1.5 w-1.5 rounded-full bg-[color:var(--royal)]" />First reading notes in preparation</p>
          </div>
        </motion.section>
      </main>
    </SiteChrome>
  );
}
