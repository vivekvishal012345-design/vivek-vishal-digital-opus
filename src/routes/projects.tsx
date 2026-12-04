import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Youtube, Wrench, Layers3, FlaskConical } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [
    { title: "Projects — Vivek Vishal" },
    { name: "description", content: "Projects by Vivek Vishal — digital publishing, video ideas and practical tools." },
    { property: "og:title", content: "Projects — Vivek Vishal" },
    { property: "og:description", content: "A workbench for experiments, tools and ideas taking shape." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/projects" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/projects" }] }),
  component: ProjectsPage,
});

const projects = [
  { number: "01", icon: Globe, title: "The personal journal", status: "Live project", detail: "This website — a home for research, writing, professional work and ideas that do not fit neatly into a social profile.", kind: "Digital publishing", featured: true, accent: "#d7b88c", stamp: "VV / WEB", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=88" },
  { number: "02", icon: Youtube, title: "Business documentary channels", status: "In development", detail: "Long-form video concepts exploring corporate disruption, strategic decisions and the stories behind businesses.", kind: "Research & storytelling", accent: "#c58a72", stamp: "FILM / 02", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1400&q=88" },
  { number: "03", icon: Wrench, title: "Personal tools & systems", status: "Exploring", detail: "Practical tools for organising research, tracking ideas and making recurring workflows easier to manage.", kind: "Experiments", accent: "#8eaa91", stamp: "LAB / 03", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=88" },
];

function Blueprint({ image, title }: { image: string; title: string }) {
  return <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" loading="lazy"/>;
}

function ProjectsPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="grid gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Projects · The workbench</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Ideas into<br/><em className="font-normal text-muted-foreground">something real.</em></h1></div>
        <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A record of things made, things being made and questions worth exploring.</p>
      </motion.header>
      <section className="py-10 sm:py-14">
        <div className="mb-7 flex items-end justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The current portfolio</p><h2 className="mt-2 font-display text-3xl sm:text-4xl">The workbench is open.</h2></div><div className="flex items-center gap-3"><span className="hidden text-[9px] uppercase tracking-[.18em] text-muted-foreground sm:inline">Scroll sideways to explore</span><Layers3 className="h-6 w-6 text-[color:var(--royal)]"/></div></div>
        <div className="project-rail" aria-label="Project collection">
          {projects.map((p,i)=>{const Icon=p.icon;return <motion.article key={p.number} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay:i*.1}} className={`project-rail-card group overflow-hidden border border-border bg-[color:var(--surface)] ${p.featured?"project-rail-card-featured":""}`}>
            <div className={`relative overflow-hidden ${p.featured?"aspect-[16/9] lg:aspect-[4/3]":"aspect-[16/9]"}`}><Blueprint image={p.image} title={p.title}/><span className="absolute left-4 top-4 border border-white/30 bg-black/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[.16em] text-white">{p.stamp}</span><span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-white/50 text-white transition-transform group-hover:rotate-12"><Icon className="h-5 w-5"/></span></div>
            <div className="p-6 sm:p-8"><div className="flex items-center justify-between gap-3"><span className="text-[9px] font-semibold uppercase tracking-[.18em] text-[color:var(--royal)]">{p.kind}</span><span className="text-[9px] uppercase tracking-[.15em] text-muted-foreground">{p.status}</span></div><h3 className="mt-3 font-display text-2xl sm:text-3xl">{p.title}</h3><p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{p.detail}</p><div className="mt-6 flex items-center justify-between border-t border-border pt-4"><span className="font-mono text-[9px] tracking-[.18em] text-muted-foreground">PROJECT / {p.number}</span><ArrowUpRight className="h-4 w-4 text-[color:var(--royal)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div></div>
          </motion.article>})}
        </div>
      </section>
      <section className="grid gap-6 border-y border-border py-8 sm:grid-cols-[.65fr_1.35fr] sm:py-10"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The method</p><h2 className="mt-2 font-display text-3xl">Make. Test. Refine.</h2></div><p className="max-w-2xl text-sm leading-7 text-muted-foreground">Not every experiment becomes a product. Planned work is labelled as planned; experiments are not presented as finished products. The useful lessons are part of the output.</p></section>
    </main>
  </SiteChrome>;
}
