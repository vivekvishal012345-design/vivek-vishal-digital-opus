import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Award } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Experience } from "@/components/portfolio/Experience";
import { EducationCerts } from "@/components/portfolio/EducationCerts";
import { Skills } from "@/components/portfolio/Skills";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Vivek Vishal" },
      {
        name: "description",
        content:
          "Professional work of Vivek Vishal — Deputy Manager at Mahindra Manulife Mutual Fund, previously Management Trainee and Assistant Manager at DSP Mutual Fund, education, NISM certification, and areas of focus.",
      },
      { property: "og:title", content: "Work — Vivek Vishal" },
      {
        property: "og:description",
        content: "Experience, education, certifications and skills — the professional record.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/work" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px]">
        <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Work · The professional record</p>
              <h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">A career<br /><em className="font-normal text-muted-foreground">in progress.</em></h1>
            </div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7">
              <p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">The work, learning and experience behind the professional journey.</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">A factual record of roles, education and areas of practice. Kept concise, with substance ahead of self-promotion.</p>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-3 border-t border-border pt-5 sm:mt-16 sm:pt-6">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.5 }}><BriefcaseBusiness className="h-4 w-4 text-[color:var(--royal)]" /><p className="mt-3 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Experience</p><p className="mt-1 font-display text-lg sm:text-xl">Roles & work</p></motion.div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34, duration: 0.5 }}><GraduationCap className="h-4 w-4 text-[color:var(--royal)]" /><p className="mt-3 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Education</p><p className="mt-1 font-display text-lg sm:text-xl">Learning</p></motion.div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.46, duration: 0.5 }}><Award className="h-4 w-4 text-[color:var(--royal)]" /><p className="mt-3 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Credentials</p><p className="mt-1 font-display text-lg sm:text-xl">Certifications</p></motion.div>
          </div>
        </motion.header>
        <Experience />
        <EducationCerts />
        <Skills />
      </main>
    </SiteChrome>
  );
}
