import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Feather } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Correspondence — Vivek Vishal" },
    { name: "description", content: "Write to Vivek Vishal — for introductions, referrals or a thoughtful conversation." },
    { property: "og:title", content: "Correspondence — Vivek Vishal" },
    { property: "og:description", content: "For introductions, referrals or a good conversation about markets." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/contact" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/contact" }] }),
  component: ContactPage,
});

function WritingDeskIllustration() {
  return (
    <svg viewBox="0 0 1600 600" role="img"
      aria-label="An illustrated handwritten letter and fountain pen on a warm wooden writing desk"
      className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="desk-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#514638" /><stop offset=".48" stopColor="#302b25" /><stop offset="1" stopColor="#171f20" />
        </linearGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7efde" /><stop offset="1" stopColor="#d9c9aa" />
        </linearGradient>
        <linearGradient id="pen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#101c20" /><stop offset=".5" stopColor="#53666a" /><stop offset="1" stopColor="#101719" />
        </linearGradient>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#e9bd79" stopOpacity=".32" /><stop offset="1" stopColor="#e9bd79" stopOpacity="0" />
        </radialGradient>
        <pattern id="desk-grain" width="180" height="42" patternUnits="userSpaceOnUse">
          <path d="M0 9 C45 3 92 17 180 7 M0 31 C60 22 110 39 180 28" fill="none" stroke="#d0ad7b" strokeOpacity=".10" strokeWidth="2" />
        </pattern>
        <filter id="paper-shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      <rect width="1600" height="600" fill="url(#desk-wood)" />
      <rect width="1600" height="600" fill="url(#desk-grain)" />
      <ellipse cx="780" cy="190" rx="720" ry="430" fill="url(#lamp-glow)" />
      <path d="M0 480 C330 450 620 520 940 478 S1370 445 1600 490" fill="none" stroke="#d8b17b" strokeOpacity=".12" strokeWidth="3" />
      <g transform="translate(420 48) rotate(-5 350 250)">
        <rect x="22" y="24" width="690" height="470" rx="8" fill="#000" opacity=".38" filter="url(#paper-shadow)" />
        <rect x="0" y="0" width="690" height="470" rx="5" fill="url(#paper)" />
        <path d="M64 94 H420 M64 132 H590 M64 170 H565 M64 208 H590 M64 246 H520 M64 284 H585 M64 322 H470" stroke="#9d8b70" strokeOpacity=".43" strokeWidth="3" />
        <path d="M70 75 C140 45 188 93 242 65 S344 80 394 55" fill="none" stroke="#8d4d3a" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <text x="64" y="58" fill="#704332" fontFamily="Georgia, serif" fontSize="24" fontStyle="italic">A note to begin</text>
        <path d="M64 380 C150 360 214 404 300 378 S440 393 520 370" fill="none" stroke="#8d4d3a" strokeWidth="3" strokeLinecap="round" opacity=".65" />
      </g>
      <g transform="translate(1030 88) rotate(28 80 210)">
        <rect x="42" y="12" width="34" height="360" rx="17" fill="url(#pen)" stroke="#a8b0a8" strokeOpacity=".55" strokeWidth="3" />
        <path d="M42 55 H76 M42 73 H76 M43 310 H75" stroke="#c6a36d" strokeWidth="5" />
        <rect x="48" y="24" width="22" height="40" rx="10" fill="#b68b55" />
        <path d="M42 370 L59 430 L76 370 Z" fill="#b7a17d" /><path d="M59 430 L59 390" stroke="#242b2b" strokeWidth="3" />
        <path d="M49 15 L59 -2 L69 15" fill="#c5a36e" /><circle cx="59" cy="88" r="5" fill="#d8bd8e" />
      </g>
      <g opacity=".55"><path d="M120 530 H1480" stroke="#d5b98e" strokeWidth="1" /><path d="M120 544 H1480" stroke="#d5b98e" strokeOpacity=".35" strokeWidth="1" /></g>
    </svg>
  );
}

function ContactPage() {
 return <SiteChrome>
  <main className="container-x">
   <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="grid min-w-0 gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[color:var(--royal)] sm:tracking-[.24em]">Correspondence · Open channel</p>
      <h1 className="mt-6 max-w-full font-display text-[clamp(2.75rem,7.4vw,8rem)] leading-[.88] tracking-[-.075em] sm:text-[clamp(4rem,8vw,8rem)]">Good things<br/><em className="font-normal text-muted-foreground">begin with hello.</em></h1>
    </div>
    <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-xl leading-[1.3] sm:pl-7 sm:text-3xl">A thoughtful introduction, a useful question or a conversation worth having.</p>
   </motion.header>
   <section className="my-8 overflow-hidden border border-[#9b805b]/40 bg-[#272b25] sm:my-12">
    <div className="relative aspect-[16/6] min-h-[180px]"><WritingDeskIllustration/><div className="absolute inset-0 bg-gradient-to-r from-[#27231e]/30 via-transparent to-[#27231e]/20" /></div>
   </section>
   <section className="grid min-w-0 gap-8 pb-8 lg:grid-cols-[.65fr_1.35fr]">
    <aside className="h-fit border border-[#9b805b]/40 bg-[#eee5d4] p-6 text-[#43372b]"><Feather className="h-5 w-5 text-[#8e3d32]"/><p className="mt-5 font-display text-3xl italic">Dear reader,</p><p className="mt-3 text-sm leading-7 text-[#6f604d]">For introductions, referrals or a conversation about mutual funds and markets. Email works best — I usually reply within two business days.</p><div className="mt-6 space-y-3 border-t border-[#92734a]/35 pt-5 text-[9px] font-semibold uppercase tracking-[.17em]"><p className="flex items-center gap-3"><Mail className="h-4 w-4"/> Email is preferred</p><p className="flex items-center gap-3"><MessageCircle className="h-4 w-4"/> A human conversation</p></div></aside>
    <div className="min-w-0 border border-border bg-[color:var(--surface)] p-4 sm:p-7"><Contact/></div>
   </section>
   <div className="border-t border-border pb-10 pt-6"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground"><ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--royal)]"/> Thank you for taking the time to write.</p></div>
  </main>
 </SiteChrome>;
}
