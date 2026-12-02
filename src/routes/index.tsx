import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Camera, Compass, Mail, PenLine, TrendingUp, Wrench } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

const sections = [
  { to: "/markets", label: "Markets Desk", line: "Independent-minded research on Indian markets, macro and risk.", icon: TrendingUp, note: "The research journal", featured: true },
  { to: "/writing", label: "Writing", line: "Notes, essays and ideas worth spending time with.", icon: PenLine, note: "Words & observations" },
  { to: "/work", label: "Work", line: "The experience, education and craft behind the work.", icon: BriefcaseBusiness, note: "A professional record" },
  { to: "/projects", label: "Projects", line: "Experiments, tools and things taking shape.", icon: Wrench, note: "Made and making" },
  { to: "/library", label: "The Library", line: "Books, references and thoughts that stay with me.", icon: BookOpen, note: "A reading life" },
  { to: "/photography", label: "Photography", line: "A visual diary of places, details and passing moments.", icon: Camera, note: "A visual journal" },
  { to: "/now", label: "Now", line: "What has my attention in this chapter of life.", icon: Compass, note: "The present tense" },
  { to: "/contact", label: "Correspondence", line: "For a good question, a thoughtful introduction or a conversation.", icon: Mail, note: "Get in touch" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vivek Vishal — A Personal Journal" },
      { name: "description", content: "A personal journal of markets, ideas, work, books, projects and the things that make a life." },
      { property: "og:title", content: "Vivek Vishal — A Personal Journal" },
      { property: "og:description", content: "Markets, ideas, work and a life in progress." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Vivek Vishal",
        jobTitle: "Deputy Manager",
        worksFor: { "@type": "Organization", name: "Mahindra Manulife Mutual Fund" },
        email: "hello@vivekvishal.com",
        url: "https://vivekvishal.com/",
        alumniOf: [{ "@type": "CollegeOrUniversity", name: "Sarala Birla University" }],
      }),
    }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteChrome>
      <div className="vv-editorial -mx-5 overflow-hidden bg-[#f3f0e8] text-[#191a17] sm:-mx-8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between border-b border-[#191a17]/20 py-4 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#55564f] sm:text-[10px]">
            <span>Independent personal journal</span>
            <span>India · Est. 2026</span>
          </div>

          <section className="relative pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
            <div className="mb-5 flex items-center justify-between gap-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#77776d]">The personal edition</span>
              <span className="hidden text-[10px] uppercase tracking-[0.22em] text-[#77776d] sm:block">Vol. 01 — An ongoing story</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(4.1rem,13.5vw,12.5rem)] font-medium leading-[0.76] tracking-[-0.085em]"
            >
              Vivek<br />
              <span className="ml-[10vw] italic font-normal text-[#77776d] sm:ml-[15vw]">Vishal.</span>
            </motion.h1>

            <div className="mt-12 grid gap-8 border-t border-[#191a17]/20 pt-6 sm:mt-16 sm:grid-cols-[1fr_1.15fr] lg:mt-20 lg:gap-20">
              <div className="flex items-start gap-4">
                <span className="mt-2 h-px w-10 shrink-0 bg-[#a24c37]" />
                <p className="max-w-xs text-[11px] font-semibold uppercase leading-[1.8] tracking-[0.18em] text-[#55564f]">
                  Markets, ideas, work<br />and the art of paying attention.
                </p>
              </div>
              <div>
                <p className="max-w-2xl font-display text-2xl leading-[1.28] tracking-[-0.035em] sm:text-3xl lg:text-[2.65rem]">
                  A curious mind at the intersection of finance, thoughtful work and a life still being written.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <Link to="/markets" className="inline-flex items-center gap-2 border-b border-[#a24c37] pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8e3f2d] transition-colors hover:text-[#191a17]">
                    Enter the Markets Desk <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link to="/work" className="inline-flex items-center gap-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55564f] transition-colors hover:text-[#191a17]">
                    A little about me <ArrowDownRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-[#191a17]/25 py-8 sm:py-12">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a24c37]">Inside this journal</p>
                <h2 className="mt-2 font-display text-3xl tracking-[-0.04em] sm:text-4xl">A few different worlds.</h2>
              </div>
              <span className="hidden text-[10px] uppercase tracking-[0.18em] text-[#77776d] sm:block">Explore by interest ↘</span>
            </div>

            <Link to="/markets" className="group mb-4 grid overflow-hidden bg-[#202c29] text-[#f3f0e8] transition-colors hover:bg-[#293b35] lg:grid-cols-[1.1fr_.9fr]">
              <div className="flex min-h-[19rem] flex-col justify-between p-6 sm:p-9 lg:p-12">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#b8c7bb]">
                  <span>01 / Featured world</span>
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div className="mt-12">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#b8c7bb]">The Markets Desk</p>
                  <h3 className="mt-3 max-w-xl font-display text-4xl leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">The world moves.<br /><em>We make sense of it.</em></h3>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#d4ddd5]">A considered view of Indian equities, macro signals, institutional flows and cross-asset risk.</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8c9a9]">Explore the research <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </div>
              <div className="relative hidden min-h-[19rem] overflow-hidden border-l border-white/10 lg:block">
                <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(135deg, transparent 0 49.8%, rgba(221,196,157,.45) 50%, transparent 50.2%), linear-gradient(45deg, transparent 0 49.8%, rgba(221,196,157,.22) 50%, transparent 50.2%)", backgroundSize: "100% 100%, 100% 100%" }} />
                <div className="absolute inset-x-10 top-1/2 h-px bg-[#e8c9a9]/40" />
                <div className="absolute left-1/2 top-10 bottom-10 w-px bg-[#e8c9a9]/30" />
                <div className="absolute right-10 top-10 font-display text-[9rem] italic leading-none text-[#e8c9a9]/20">M</div>
                <div className="absolute bottom-9 left-9 text-[9px] uppercase tracking-[0.24em] text-[#b8c7bb]">Observation · Context · Perspective</div>
              </div>
            </Link>

            <div className="grid border-l border-t border-[#191a17]/20 sm:grid-cols-2 lg:grid-cols-4">
              {sections.filter((s) => !("featured" in s && s.featured)).map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div key={s.to} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.35, delay: (i % 4) * 0.04 }}>
                    <Link to={s.to} className="group flex min-h-[190px] flex-col justify-between border-b border-r border-[#191a17]/20 p-5 transition-colors hover:bg-[#e9e5db] sm:min-h-[205px] sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] uppercase tracking-[0.18em] text-[#88877d]">0{i + 2}</span>
                        <Icon className="h-4 w-4 text-[#a24c37] transition-transform group-hover:-translate-y-1" />
                      </div>
                      <div>
                        <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#88877d]">{s.note}</p>
                        <h3 className="font-display text-2xl tracking-[-0.035em]">{s.label}</h3>
                        <p className="mt-2 max-w-[18rem] text-xs leading-5 text-[#66675f]">{s.line}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {sections.filter((s) => !("featured" in s && s.featured)).map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.to}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: (i % 2) * 0.04 }}
                className="bg-background"
              >
                <Link to={s.to} className="group flex h-full min-h-36 flex-col justify-between p-5 transition-colors hover:bg-[color:var(--surface)] sm:min-h-40 sm:p-7">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-[color:var(--royal)]" />
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--royal)]" />
                  </div>
                  <div className="mt-7">
                    <h3 className="font-display text-2xl font-medium tracking-tight">{s.label}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{s.line}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SiteChrome>
  );
}
