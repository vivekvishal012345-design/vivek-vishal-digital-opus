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
        "@context": "https://schema.org", "@type": "Person", name: "Vivek Vishal",
        jobTitle: "Deputy Manager", worksFor: { "@type": "Organization", name: "Mahindra Manulife Mutual Fund" },
        email: "hello@vivekvishal.com", url: "https://vivekvishal.com/",
        alumniOf: [{ "@type": "CollegeOrUniversity", name: "Sarala Birla University" }],
      }),
    }],
  }),
  component: Home,
});

function EditorialPortrait() {
  return (
    <svg viewBox="0 0 620 760" role="img" aria-label="Abstract editorial portrait illustration placeholder" className="h-full w-full">
      <defs>
        <linearGradient id="portrait-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d6b69a"/><stop offset="1" stopColor="#805b4d"/></linearGradient>
        <linearGradient id="portrait-coat" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#26312e"/><stop offset="1" stopColor="#101817"/></linearGradient>
        <radialGradient id="portrait-light"><stop stopColor="#f5ddc4" stopOpacity=".8"/><stop offset="1" stopColor="#f5ddc4" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="620" height="760" fill="url(#portrait-bg)"/>
      <circle cx="420" cy="170" r="240" fill="url(#portrait-light)"/>
      <path d="M20 760 90 520 210 440 310 420 430 450 550 540 620 760Z" fill="url(#portrait-coat)"/>
      <path d="M205 445 310 540 415 445 455 760 160 760Z" fill="#e9dfd0"/>
      <path d="M190 235Q190 80 316 82Q445 86 438 250L423 385Q402 475 312 480Q222 470 198 375Z" fill="#332923"/>
      <ellipse cx="315" cy="290" rx="112" ry="145" fill="#b87959"/>
      <path d="M202 263Q190 110 320 108Q430 108 435 245Q390 192 337 187Q270 185 202 263Z" fill="#211d1b"/>
      <path d="M238 300Q260 287 282 300M347 300Q370 286 391 300" fill="none" stroke="#30211d" strokeWidth="9" strokeLinecap="round"/>
      <path d="M313 305 299 355 324 358" fill="none" stroke="#8d523f" strokeWidth="7" strokeLinecap="round"/>
      <path d="M270 402Q312 423 357 399" fill="none" stroke="#6d352e" strokeWidth="8" strokeLinecap="round"/>
      <path d="M185 248Q164 330 205 407L180 520 85 568 50 260Z" fill="#6d4437" opacity=".7"/>
      <path d="M440 238Q472 355 420 420L466 536 555 565 580 270Z" fill="#47332e" opacity=".55"/>
      <path d="M0 690Q160 650 310 690T620 680V760H0Z" fill="#101817" opacity=".3"/>
      <text x="36" y="58" fill="#fff7eb" fontSize="12" letterSpacing="4">PORTRAIT STUDY / 01</text>
    </svg>
  );
}

function Home() {
  return (
    <SiteChrome>
      <div className="vv-editorial -mx-5 overflow-hidden bg-[#eee9df] text-[#191a17] sm:-mx-8">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between border-b border-[#191a17]/20 py-4 text-[9px] font-semibold uppercase tracking-[.24em] text-[#55564f] sm:text-[10px]">
            <span>The personal edition · India</span><span>Vol. 01 — 2026 / Ongoing</span>
          </div>
          <motion.section initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .12, delayChildren: .12 } }}} className="relative grid gap-8 pb-12 pt-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-12 lg:pb-20 lg:pt-12">
            <div className="relative z-10 flex flex-col justify-between">
              <motion.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }} className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[.25em] text-[#77776d]">
                <span>A life in several chapters</span><span className="hidden sm:inline">The independent journal</span>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="relative py-12 lg:py-20">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.3em] text-[#8e3f2d]">The person behind the pages</p>
                <h1 className="font-display text-[clamp(5rem,12vw,11.5rem)] font-medium leading-[.72] tracking-[-.095em]">Vivek<br/><span className="ml-[8vw] italic font-normal text-[#8e3f2d]">Vishal.</span></h1>
                <p className="mt-10 max-w-md font-display text-xl leading-[1.35] tracking-[-.025em] sm:text-2xl">Markets, ideas, work and the art of paying attention.</p>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#191a17]/20 pt-5">
                <Link to="/markets" className="inline-flex items-center gap-2 border-b border-[#a24c37] pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#8e3f2d]">Enter the Markets Desk <ArrowUpRight className="h-4 w-4"/></Link>
                <Link to="/work" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#55564f]">The story so far <ArrowDownRight className="h-4 w-4"/></Link>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: .97, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .18, ease: [.2,.8,.2,1] }} className="relative min-h-[470px] overflow-hidden bg-[#a17b67] sm:min-h-[620px] lg:min-h-[760px]">
              <div className="absolute inset-0"><EditorialPortrait/></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#171c19]/65 via-transparent to-[#171c19]/10"/>
              <div className="absolute left-5 top-5 border border-white/60 px-3 py-2 text-[9px] font-semibold uppercase tracking-[.22em] text-white">An editorial portrait placeholder</div>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-[#fff8ef] sm:bottom-9 sm:left-9 sm:right-9">
                <div><p className="text-[9px] uppercase tracking-[.25em] text-white/70">A personal journal</p><p className="mt-2 font-display text-3xl italic sm:text-4xl">In the making.</p></div>
                <span className="text-right text-[9px] uppercase tracking-[.18em] text-white/75">Replace with<br/>your portrait</span>
              </div>
            </motion.div>
          </motion.section>
          <section className="border-y border-[#191a17]/25 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[9px] font-semibold uppercase tracking-[.22em] text-[#66675f]"><span>Finance · Curiosity · Craft</span><span>One identity, many worlds</span><span>Scroll to explore ↓</span></div>
          </section>
          <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .7 }} className="py-12 sm:py-16">
            <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#a24c37]">Inside this journal</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em] sm:text-4xl">A few different worlds.</h2></div><span className="hidden text-[10px] uppercase tracking-[.18em] text-[#77776d] sm:block">Explore by interest ↘</span></div>
            <Link to="/markets" className="group mb-4 grid overflow-hidden bg-[#202c29] text-[#f3f0e8] transition-colors hover:bg-[#293b35] lg:grid-cols-[1.1fr_.9fr]">
              <div className="flex min-h-[19rem] flex-col justify-between p-6 sm:p-9 lg:p-12"><div className="flex items-center justify-between text-[10px] uppercase tracking-[.2em] text-[#b8c7bb]"><span>01 / Featured world</span><TrendingUp className="h-4 w-4"/></div><div className="mt-12"><p className="text-[10px] uppercase tracking-[.22em] text-[#b8c7bb]">The Markets Desk</p><h3 className="mt-3 max-w-xl font-display text-4xl leading-[1.02] tracking-[-.045em] sm:text-5xl lg:text-6xl">The world moves.<br/><em>We make sense of it.</em></h3><p className="mt-5 max-w-lg text-sm leading-7 text-[#d4ddd5]">A considered view of Indian equities, macro signals, institutional flows and cross-asset risk.</p></div><span className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#e8c9a9]">Explore the research <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></span></div>
              <div className="relative hidden min-h-[19rem] overflow-hidden border-l border-white/10 lg:block"><svg viewBox="0 0 600 420" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice"><path d="M0 320 90 280 160 305 230 190 300 220 370 130 445 170 520 70 600 90" fill="none" stroke="#e8c9a9" strokeWidth="3"/><path d="M0 360H600M40 0V420M180 0V420M320 0V420M460 0V420" stroke="#e8c9a9" opacity=".18"/><circle cx="520" cy="70" r="8" fill="#e8c9a9"/></svg><div className="absolute bottom-8 left-8 text-[9px] uppercase tracking-[.24em] text-[#b8c7bb]">Observation · Context · Perspective</div></div>
            </Link>
            <div className="grid border-l border-t border-[#191a17]/20 sm:grid-cols-2 lg:grid-cols-4">
              {sections.filter((s) => !("featured" in s && s.featured)).map((s, i) => { const Icon = s.icon; return <motion.div key={s.to} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .5, delay: (i % 4) * .07 }} whileHover={{ y: -4 }}><Link to={s.to} className="group flex min-h-[190px] flex-col justify-between border-b border-r border-[#191a17]/20 p-5 transition-colors hover:bg-[#e3dccf] sm:min-h-[205px] sm:p-6"><div className="flex items-center justify-between"><span className="text-[9px] uppercase tracking-[.18em] text-[#88877d]">0{i+2}</span><Icon className="h-4 w-4 text-[#a24c37] transition-transform group-hover:-translate-y-1"/></div><div><p className="mb-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[#88877d]">{s.note}</p><h3 className="font-display text-2xl tracking-[-.035em]">{s.label}</h3><p className="mt-2 max-w-[18rem] text-xs leading-5 text-[#66675f]">{s.line}</p></div></Link></motion.div>; })}
            </div>
          </motion.section>
        </div>
      </div>
    </SiteChrome>
  );
}
