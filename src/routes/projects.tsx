import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Youtube, Wrench, Layers3 } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Vivek Vishal" },
      { name: "description", content: "Projects by Vivek Vishal — digital publishing, video ideas and small tools built around finance and personal knowledge." },
      { property: "og:title", content: "Projects — Vivek Vishal" },
      { property: "og:description", content: "A workbench for experiments, tools and ideas taking shape." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/projects" }],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    number: "01",
    icon: Globe,
    title: "The personal journal",
    status: "Live project",
    detail: "This website — a home for research, writing, professional work and the ideas that do not fit neatly into a social profile.",
    kind: "Digital publishing",
    featured: true,
  },
  {
    number: "02",
    icon: Youtube,
    title: "Business documentary channels",
    status: "In development",
    detail: "A long-form video concept exploring corporate disruption, strategic decisions and the stories behind businesses.",
    kind: "Research & storytelling",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Personal tools & systems",
    status: "Exploring",
    detail: "Small practical tools for organising research, tracking ideas and making recurring personal workflows easier to manage.",
    kind: "Experiments",
  },
];

function ProjectsPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
        <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Projects · The workbench</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Ideas into<br /><em className="font-normal text-muted-foreground">something real.</em></h1></div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7"><p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">A record of things made, things being made and questions worth exploring.</p><p className="mt-4 text-sm leading-7 text-muted-foreground">Not every experiment becomes a product. The point is to build, learn and keep the useful parts.</p></div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-border pt-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground sm:mt-16"><span>Selected experiments</span><span>Make · Test · Refine</span></div>
        </motion.header>

        <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65 }} className="py-10 sm:py-14">
          <div className="mb-7 flex items-end justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The current portfolio</p><h2 className="mt-2 font-display text-3xl tracking-[-.045em] sm:text-4xl">A few things in motion.</h2></div><Layers3 className="hidden h-6 w-6 text-[color:var(--royal)] sm:block" /></div>
          <div className="grid gap-4 lg:grid-cols-2">
            {projects.map((p) => {
              const Icon = p.icon;
              return <motion.article key={p.number} data-project-index={p.number} initial={{ opacity: 0, y: 30, scale: 0.985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65, delay: Number(p.number) * 0.09 }} whileHover={{ y: -6 }} className={`group relative flex min-h-[280px] flex-col overflow-hidden border border-border p-6 transition-colors hover:bg-[color:var(--surface)] sm:p-8 ${p.featured ? "lg:row-span-2 lg:min-h-[580px] lg:p-10" : ""}`}>
                <div className="flex items-center justify-between"><span className="text-[10px] font-semibold tracking-[.18em] text-[color:var(--royal)]">{p.number} / {p.kind}</span><span className="grid h-11 w-11 place-items-center rounded-full border border-[color:var(--royal)]/30 text-[color:var(--royal)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105"><Icon className="h-5 w-5" /></span></div>
                <div className="mt-auto pt-16"><span className="inline-flex border-b border-[color:var(--royal)]/50 pb-1 text-[9px] font-semibold uppercase tracking-[.18em] text-muted-foreground">{p.status}</span><h3 className="mt-4 max-w-xl font-display text-3xl leading-[1.05] tracking-[-.045em] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">{p.title}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{p.detail}</p></div>
              </motion.article>;
            })}
          </div>
        </motion.section>
        <section className="grid gap-6 border-y border-border py-8 sm:grid-cols-[.65fr_1.35fr] sm:py-10"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">A working note</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em]">Progress over polish.</h2></div><div className="max-w-2xl"><p className="text-sm leading-7 text-muted-foreground">This page will change as projects become real enough to show. Planned work is labelled as planned; experiments are not presented as finished products. Where a project becomes public, its details and links will live here.</p><span className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[color:var(--royal)]">Built in the open <ArrowUpRight className="h-3.5 w-3.5" /></span></div></section>
      </main>
    </SiteChrome>
  );
}
