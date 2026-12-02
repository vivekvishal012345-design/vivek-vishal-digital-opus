import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Camera, Compass, Mail, PenLine, TrendingUp, Wrench } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

const sections = [
  { to: "/markets", label: "Markets", line: "A research desk for Indian equities, macro signals, and cross-asset risk.", icon: TrendingUp, featured: true },
  { to: "/writing", label: "Writing", line: "Essays and notes on markets, funds, and ideas worth thinking about.", icon: PenLine },
  { to: "/work", label: "Work", line: "Professional experience, education, certifications, and skills.", icon: BriefcaseBusiness },
  { to: "/library", label: "Library", line: "Books I return to, with short reflections on why they stay.", icon: BookOpen },
  { to: "/projects", label: "Projects", line: "Tools, experiments, and things I'm quietly building.", icon: Wrench },
  { to: "/photography", label: "Photography", line: "A growing collection from travel and everyday life.", icon: Camera },
  { to: "/now", label: "Now", line: "What has my attention in this season of life.", icon: Compass },
  { to: "/principles", label: "Principles", line: "The ideas and standards I try to bring to my work.", icon: ArrowUpRight },
  { to: "/contact", label: "Contact", line: "For introductions, referrals, or a thoughtful conversation.", icon: Mail },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vivek Vishal — Markets, Ideas, Work" },
      {
        name: "description",
        content:
          "The personal website of Vivek Vishal: market research, writing, professional work, books, projects, and an evolving record of ideas.",
      },
      { property: "og:title", content: "Vivek Vishal — Markets, Ideas, Work" },
      {
        property: "og:description",
        content:
          "A personal home for market research, writing, professional work, and ideas worth returning to.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vivek Vishal" },
      {
        name: "twitter:description",
        content: "Markets, ideas, work, and a life in progress.",
      },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/" }],
    scripts: [
      {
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
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteChrome>
      <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 right-[-10%] h-[440px] w-[640px] rounded-full bg-[color:var(--royal)] opacity-[0.11] blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                "linear-gradient(to right, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "linear-gradient(to bottom, black, transparent 78%)",
            }}
          />
        </div>

        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]"
          >
            <span className="h-px w-8 bg-[color:var(--royal)]" />
            Markets · Ideas · Work
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] lg:items-end lg:gap-16">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl font-display text-[clamp(3.5rem,11vw,7.5rem)] font-medium leading-[0.92] tracking-[-0.055em]"
              >
                Vivek Vishal<span className="text-[color:var(--royal)]">.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="mt-7 max-w-2xl text-lg leading-[1.7] text-foreground/80 sm:text-xl"
              >
                I work in asset management and write about markets, ideas, and the systems behind good decisions. This is a living record of the work and questions I keep returning to.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/markets"
                  className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[color:var(--royal)] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Explore Markets <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-[color:var(--surface)]"
                >
                  My work <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>

            <motion.aside
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="border-l border-border pl-5 sm:pl-6 lg:mb-2"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">A little context</div>
              <div className="mt-5 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Currently</div>
                  <div className="mt-1 text-base leading-relaxed">Deputy Manager, Mahindra Manulife Mutual Fund</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Education</div>
                  <div className="mt-1 text-base">MBA · Finance</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Based in</div>
                  <div className="mt-1 text-base">India</div>
                </div>
              </div>
              <Link to="/now" className="mt-6 inline-flex items-center gap-2 text-sm text-[color:var(--royal)] hover:underline">
                What I'm focused on now <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="container-x pb-20 sm:pb-28">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">The workbench</div>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">What I'm working on.</h2>
          </div>
          <span className="hidden pb-1 text-xs text-muted-foreground sm:block">A selection of this site</span>
        </div>

        <Link
          to="/markets"
          className="group relative mb-5 grid overflow-hidden rounded-2xl border border-[color:var(--royal)]/30 bg-[color:var(--surface)] p-6 transition-all hover:border-[color:var(--royal)]/70 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[color:var(--royal)] opacity-[0.12] blur-[90px] transition-opacity group-hover:opacity-20" />
          <div className="relative">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">
              <TrendingUp className="h-4 w-4" /> Featured · Markets Desk
            </div>
            <h3 className="mt-5 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Indian markets, read carefully.
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A research desk for Indian equities, macro signals, institutional flows, and cross-asset risk — with sources, timestamps, and uncertainty kept visible.
            </p>
          </div>
          <span className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-foreground lg:mt-0">
            Enter the desk <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
        </Link>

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
      </section>
    </SiteChrome>
  );
}
