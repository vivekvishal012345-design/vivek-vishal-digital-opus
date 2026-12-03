import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, ChartNoAxesCombined, Lightbulb } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/writing")({
  head: () => ({
    meta: [
      { title: "Writing — Vivek Vishal" },
      {
        name: "description",
        content:
          "Essays and notes by Vivek Vishal on markets, mutual funds, investing, strategy and ideas worth thinking about.",
      },
      { property: "og:title", content: "Writing — Vivek Vishal" },
      {
        property: "og:description",
        content: "A considered collection of essays, notes and observations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/writing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/writing" }],
  }),
  component: WritingPage,
});

const themes = [
  {
    number: "01",
    icon: ChartNoAxesCombined,
    title: "Markets & money",
    description:
      "The behaviour of markets, the business behind a stock, mutual funds and the decisions investors have to make.",
    note: "Research, context, perspective",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy & systems",
    description:
      "How organisations compete, why systems succeed or fail, and the ideas that make complicated things easier to understand.",
    note: "Business, people, decisions",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Notes from the margins",
    description:
      "Observations from reading, learning and everyday life — the smaller questions that often lead to more interesting ones.",
    note: "Reading, curiosity, reflection",
  },
];

function WritingPage() {
  return (
    <SiteChrome>
      <div className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
        <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-[color:var(--royal)] opacity-[0.10] blur-[110px]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--royal)]">The notebook · Words & observations</p>
              <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.8rem,9vw,8rem)] font-medium leading-[.86] tracking-[-.075em]">
                Writing,<br /><em className="font-normal text-muted-foreground">in the margins.</em>
              </h1>
            </div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 pb-1 sm:pl-7">
              <p className="font-display text-2xl leading-[1.35] tracking-[-.025em] sm:text-3xl">
                Some ideas deserve more than a passing thought.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                A growing collection of essays and notes on markets, business, strategy and the things I am trying to understand more deeply.
              </p>
            </div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-border pt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:mt-16">
            <span>Independent notes</span>
            <span>Published when ready · Never for the sake of a schedule</span>
          </div>
        </motion.header>

        <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65 }} className="py-10 sm:py-14">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]">The subject matter</p>
              <h2 className="mt-2 font-display text-3xl tracking-[-.045em] sm:text-4xl">Three lines of inquiry.</h2>
            </div>
            <span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">A living notebook ↘</span>
          </div>
          <div className="grid border-l border-t border-border md:grid-cols-3">
            {themes.map((theme) => {
              const Icon = theme.icon;
              return (
                <motion.article key={theme.number} data-entry-index={theme.number} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: Number(theme.number) * 0.1 }} whileHover={{ y: -6 }} className="group flex min-h-[280px] flex-col border-b border-r border-border p-6 transition-colors hover:bg-[color:var(--surface)] sm:p-7 lg:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[color:var(--royal)]">{theme.number}</span>
                    <Icon className="h-5 w-5 text-[color:var(--royal)]" />
                  </div>
                  <div className="mt-auto pt-12">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{theme.note}</p>
                    <h3 className="mt-3 font-display text-2xl tracking-[-.035em] transition-transform duration-300 group-hover:translate-x-1">{theme.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{theme.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.22 }} transition={{ duration: 0.7 }} className="relative overflow-hidden bg-[color:var(--surface)] p-6 sm:p-9 lg:p-12">
          <div className="pointer-events-none absolute -right-10 -top-16 font-display text-[15rem] italic leading-none text-[color:var(--royal)] opacity-[0.06]">W</div>
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]">A note on publishing</p>
              <h2 className="mt-4 max-w-2xl font-display text-3xl leading-[1.08] tracking-[-.045em] sm:text-4xl">Clarity first. Frequency second.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                This space is being built carefully. Pieces will appear here when they are researched, considered and ready to stand on their own. Until then, this page is a map of the questions that guide the writing — not a list of articles that do not yet exist.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 border-b border-[color:var(--royal)] pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--royal)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--royal)]" />
              The notebook is taking shape <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </motion.section>
      </div>
    </SiteChrome>
  );
}
