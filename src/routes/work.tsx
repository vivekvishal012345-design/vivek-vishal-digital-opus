import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Award, ArrowDown } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Experience } from "@/components/portfolio/Experience";
import { EducationCerts } from "@/components/portfolio/EducationCerts";
import { Skills } from "@/components/portfolio/Skills";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: [
    { title: "Work — Vivek Vishal" },
    { name: "description", content: "Professional work of Vivek Vishal — Deputy Manager at Mahindra Manulife Mutual Fund, previously Management Trainee and Assistant Manager at DSP Mutual Fund, education, NISM certification, and areas of focus." },
    { property: "og:title", content: "Work — Vivek Vishal" },
    { property: "og:description", content: "Experience, education, certifications and skills — the professional record." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/work" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/work" }] }),
  component: WorkPage,
});

const milestones = [
  { date: "2024", label: "The beginning", detail: "MBA in Finance · Sarala Birla University", tone: "study" },
  { date: "2024—25", label: "Learning the industry", detail: "Management Trainee · DSP Mutual Fund", tone: "field" },
  { date: "2025—26", label: "Building relationships", detail: "Assistant Manager · DSP Mutual Fund", tone: "field" },
  { date: "2026—", label: "A new chapter", detail: "Deputy Manager · Mahindra Manulife Mutual Fund", tone: "current" },
];

function WorkPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
      <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pt-36">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Work · The professional record</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.82] tracking-[-.075em]">A career<br/><em className="font-normal text-muted-foreground">in progress.</em></h1></div>
          <div className="group relative min-h-[260px] overflow-hidden border border-[#c6a779]/45 bg-[#202d2a] p-6 text-[#eee5d6] shadow-[0_24px_65px_-38px_rgba(0,0,0,.8)] sm:min-h-[340px] sm:p-8">
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" alt="Sunlit contemporary workspace with a long shared desk" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" loading="lazy"/>
            <div className="absolute inset-0 bg-gradient-to-br from-[#14201c]/80 via-[#14201c]/45 to-[#14201c]/75"/>
            <svg viewBox="0 0 500 260" className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true"><path d="M0 210 95 170 185 185 270 90 355 120 500 30" fill="none" stroke="#e2c79d" strokeWidth="2"/><path d="M0 235H500M70 0V260M170 0V260M270 0V260M370 0V260" stroke="#e2c79d" opacity=".22"/>{[[95,170],[185,185],[270,90],[355,120],[500,30]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" fill="#f0d7ad"/>)}</svg>
            <div className="relative flex min-h-[212px] flex-col justify-between sm:min-h-[276px]"><span className="text-[9px] uppercase tracking-[.22em] text-[#e4d1b2]">A professional journey / 01</span><div><p className="font-display text-3xl leading-tight sm:text-4xl">Learning by doing.<br/><em>Growing with intent.</em></p><p className="mt-3 max-w-xs text-xs leading-5 text-[#f2e8d8]/85">Finance, distribution, relationships and a continuing education in the business.</p></div></div>
            <span className="absolute bottom-4 right-5 text-[8px] uppercase tracking-[.2em] text-white/65">Editorial atmosphere</span>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-3 border-t border-border pt-5 sm:mt-16 sm:pt-6">
          <div><BriefcaseBusiness className="h-4 w-4 text-[color:var(--royal)]"/><p className="mt-3 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Experience</p><p className="mt-1 font-display text-lg sm:text-xl">Roles & work</p></div>
          <div><GraduationCap className="h-4 w-4 text-[color:var(--royal)]"/><p className="mt-3 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Education</p><p className="mt-1 font-display text-lg sm:text-xl">Learning</p></div>
          <div><Award className="h-4 w-4 text-[color:var(--royal)]"/><p className="mt-3 text-[9px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Credentials</p><p className="mt-1 font-display text-lg sm:text-xl">Certifications</p></div>
        </div>
      </motion.header>
      <section className="py-10 sm:py-14"><div className="mb-7 flex items-center justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[color:var(--royal)]">The route so far</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em]">A timeline of chapters.</h2></div><ArrowDown className="h-5 w-5 text-[color:var(--royal)]"/></div>
        <div className="grid gap-3 md:grid-cols-4">{milestones.map((item,i)=><motion.article key={item.date} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.08}} className="relative min-h-[175px] border-t-2 border-[color:var(--royal)] bg-[color:var(--surface)] p-5"><p className="font-mono text-[10px] tracking-[.16em] text-[color:var(--royal)]">{item.date}</p><h3 className="mt-7 font-display text-xl">{item.label}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{item.detail}</p><span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-[color:var(--royal)]"/></motion.article>)}</div>
      </section>
      <div className="border-t border-border pt-8"><Experience/><EducationCerts/><Skills/></div>
    </main>
  </SiteChrome>;
}
