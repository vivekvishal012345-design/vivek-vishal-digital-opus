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
  { number: "01", icon: Globe, title: "The personal journal", status: "Live project", detail: "This website — a home for research, writing, professional work and ideas that do not fit neatly into a social profile.", kind: "Digital publishing", featured: true, accent: "#d7b88c", stamp: "VV / WEB" },
  { number: "02", icon: Youtube, title: "Business documentary channels", status: "In development", detail: "Long-form video concepts exploring corporate disruption, strategic decisions and the stories behind businesses.", kind: "Research & storytelling", accent: "#c58a72", stamp: "FILM / 02" },
  { number: "03", icon: Wrench, title: "Personal tools & systems", status: "Exploring", detail: "Practical tools for organising research, tracking ideas and making recurring workflows easier to manage.", kind: "Experiments", accent: "#8eaa91", stamp: "LAB / 03" },
];

function Blueprint({ index }: { index: number }) {
  return <svg viewBox="0 0 600 330" className="h-full w-full" aria-hidden="true">
    <defs><pattern id={`grid-${index}`} width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="currentColor" strokeOpacity=".15"/></pattern></defs>
    <rect width="600" height="330" fill={["#283b36","#302b29","#29352d"][index]} /><rect width="600" height="330" fill={`url(#grid-${index})`}/>
    {index===0?<g fill="none" stroke="#d7b88c"><rect x="155" y="45" width="285" height="230" strokeWidth="2"/><rect x="175" y="65" width="245" height="190" strokeOpacity=".5"/><path d="M175 105H420M175 220H420M300 65V255" strokeOpacity=".5"/><path d="M210 180 255 145 300 166 350 110 390 130" strokeWidth="3"/></g>:index===1?<g fill="none" stroke="#d5a18c"><rect x="125" y="55" width="350" height="220" strokeWidth="2"/><path d="M160 95H440M160 130H365M160 165H405" strokeOpacity=".65" strokeWidth="5"/><circle cx="410" cy="220" r="38" strokeWidth="3"/><path d="M395 198 435 242M435 198 395 242" strokeWidth="2"/></g>:<g fill="none" stroke="#a7c1a8"><circle cx="300" cy="165" r="105"/><circle cx="300" cy="165" r="65"/><path d="M195 165H405M300 60V270M230 95 370 235M370 95 230 235" strokeOpacity=".65"/></g>}
    <text x="28" y="300" fill="#eee5d6" fontSize="12" letterSpacing="4">CONCEPT BOARD / 0{index+1}</text>
  </svg>;
}

function ProjectsPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="grid gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Projects · The workbench</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Ideas into<br/><em className="font-normal text-muted-foreground">something real.</em></h1></div>
        <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A record of things made, things being made and questions worth exploring.</p>
      </motion.header>
      <section className="py-10 sm:py-14">
        <div className="mb-7 flex items-end justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The current portfolio</p><h2 className="mt-2 font-display text-3xl sm:text-4xl">The workbench is open.</h2></div><Layers3 className="hidden h-6 w-6 text-[color:var(--royal)] sm:block"/></div>
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((p,i)=>{const Icon=p.icon;return <motion.article key={p.number} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay:i*.1}} className={`group overflow-hidden border border-border bg-[color:var(--surface)] ${p.featured?"lg:row-span-2":""}`}>
            <div className={`relative overflow-hidden ${p.featured?"aspect-[16/9] lg:aspect-[4/3]":"aspect-[16/9]"}`}><Blueprint index={i}/><span className="absolute left-4 top-4 border border-white/30 bg-black/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[.16em] text-white">{p.stamp}</span><span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-white/50 text-white transition-transform group-hover:rotate-12"><Icon className="h-5 w-5"/></span></div>
            <div className="p-6 sm:p-8"><div className="flex items-center justify-between gap-3"><span className="text-[9px] font-semibold uppercase tracking-[.18em] text-[color:var(--royal)]">{p.kind}</span><span className="text-[9px] uppercase tracking-[.15em] text-muted-foreground">{p.status}</span></div><h3 className="mt-3 font-display text-2xl sm:text-3xl">{p.title}</h3><p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{p.detail}</p><div className="mt-6 flex items-center justify-between border-t border-border pt-4"><span className="font-mono text-[9px] tracking-[.18em] text-muted-foreground">PROJECT / {p.number}</span><ArrowUpRight className="h-4 w-4 text-[color:var(--royal)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div></div>
          </motion.article>})}
        </div>
      </section>
      <section className="grid gap-6 border-y border-border py-8 sm:grid-cols-[.65fr_1.35fr] sm:py-10"><div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[color:var(--royal)]">The method</p><h2 className="mt-2 font-display text-3xl">Make. Test. Refine.</h2></div><p className="max-w-2xl text-sm leading-7 text-muted-foreground">Not every experiment becomes a product. Planned work is labelled as planned; experiments are not presented as finished products. The useful lessons are part of the output.</p></section>
    </main>
  </SiteChrome>;
}
