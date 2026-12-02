import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

const principles = [
  { n: "01", title: "Know the product before you speak to it.", body: "Read the factsheet, the commentary, the annual report. Opinions held without the reading behind them don't age well." },
  { n: "02", title: "Prefer clarity over cleverness.", body: "Simple language, honest framing. If a point needs jargon to hold together, it usually doesn't hold together." },
  { n: "03", title: "Long horizons over loud takes.", body: "Most of what matters — in markets, in careers, in writing — compounds quietly over years. Act accordingly." },
  { n: "04", title: "Be useful to the person in front of you.", body: "Distributor, advisor, colleague, reader. If the work doesn't help someone specific do their job better, it's decoration." },
  { n: "05", title: "Keep opinions revisable.", body: "Hold views strongly enough to act, loosely enough to update. The market rarely rewards ego." },
  { n: "06", title: "Publish when it's ready, not when it's due.", body: "This site has no cadence. Things go up when they're finished — and not before." },
];

export const Route = createFileRoute("/principles")({
  head: () => ({
    meta: [
      { title: "Principles — Vivek Vishal" },
      { name: "description", content: "How Vivek Vishal tries to think and work — a short set of principles kept honest and revised over time." },
      { property: "og:title", content: "Principles — Vivek Vishal" },
      { property: "og:description", content: "A short set of principles on how I try to think, work and hold opinions." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/principles" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/principles" }],
  }),
  component: PrinciplesPage,
});

function PrinciplesPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
        <motion.header initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Principles · A working philosophy</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">The way<br /><em className="font-normal text-muted-foreground">I work.</em></h1></div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7"><p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">Standards for the work. Reminders for the person doing it.</p><p className="mt-4 text-sm leading-7 text-muted-foreground">Not rules for other people. A set of ideas to return to, question and revise as experience accumulates.</p></div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-border pt-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground sm:mt-16"><span>Personal working principles</span><span>Six reminders</span></div>
        </motion.header>
        <section className="py-10 sm:py-14">
          <ol className="border-l border-t border-border">
            {principles.map((p) => <motion.li key={p.n} data-principle-index={p.n} initial={{ opacity: 0, y: 34, clipPath: "inset(0 0 18% 0)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true, amount: 0.28 }} transition={{ duration: 0.65, delay: Number(p.n.slice(1)) * 0.045, ease: [0.22, 1, 0.36, 1] }} className="grid gap-4 border-b border-r border-border p-5 sm:grid-cols-[5rem_.9fr_1.1fr] sm:items-start sm:gap-8 sm:p-8">
              <span className="font-display text-2xl italic text-[color:var(--royal)]">{p.n}</span>
              <h2 className="max-w-md font-display text-2xl leading-[1.12] tracking-[-.035em] sm:text-3xl">{p.title}</h2>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground">{p.body}</p>
            </motion.li>)}
          </ol>
        </section>
        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="border-y border-border py-8 sm:py-10"><p className="max-w-3xl font-display text-2xl leading-[1.3] tracking-[-.025em] sm:text-3xl">“Keep opinions revisable.” Perhaps the most important principle of all — especially when the evidence changes.</p></motion.section>
      </main>
    </SiteChrome>
  );
}
