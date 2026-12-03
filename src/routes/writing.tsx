import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, ChartNoAxesCombined, Lightbulb, LibraryBig } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/writing")({
  head: () => ({ meta: [
    { title: "Writing — Vivek Vishal" },
    { name: "description", content: "Essays and notes by Vivek Vishal on markets, mutual funds, investing, strategy and ideas worth thinking about." },
    { property: "og:title", content: "Writing — Vivek Vishal" },
    { property: "og:description", content: "A considered collection of essays, notes and observations." },
    { property: "og:type", content: "website" }, { property: "og:url", content: "https://vivekvishal.com/writing" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://vivekvishal.com/writing" }] }),
  component: WritingPage,
});

const themes = [
  { number: "01", icon: ChartNoAxesCombined, title: "Markets & money", description: "The behaviour of markets, the business behind a stock, mutual funds and the decisions investors have to make.", note: "Research, context, perspective", spine: "#6e4032" },
  { number: "02", icon: Lightbulb, title: "Strategy & systems", description: "How organisations compete, why systems succeed or fail, and the ideas that make complicated things easier to understand.", note: "Business, people, decisions", spine: "#394b43" },
  { number: "03", icon: BookOpen, title: "Notes from the margins", description: "Observations from reading, learning and everyday life — the smaller questions that often lead to more interesting ones.", note: "Reading, curiosity, reflection", spine: "#8b7049" },
];

function LibraryIllustration() {
  return <svg viewBox="0 0 900 470" className="h-full w-full" role="img" aria-label="Illustration of an antique library bookshelf and reading desk">
    <defs><linearGradient id="library-wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#47352b"/><stop offset="1" stopColor="#1f2925"/></linearGradient><linearGradient id="lamp-glow"><stop stopColor="#e6bd7c" stopOpacity=".55"/><stop offset="1" stopColor="#e6bd7c" stopOpacity="0"/></linearGradient></defs>
    <rect width="900" height="470" fill="url(#library-wall)"/>
    <path d="M25 35H875V330H25Z" fill="#171e1b" stroke="#a98a60" strokeWidth="8"/>
    {[0,1,2].map((row)=><g key={row}><path d={`M35 ${125+row*96}H865`} stroke="#a98a60" strokeWidth="10"/>{Array.from({length:22},(_,i)=><rect key={i} x={48+i*36} y={48+row*96+(i%3)*5} width={18+(i%4)*3} height={68-(i%3)*8} rx="2" fill={["#7c4b39","#9c8056","#52675b","#b18c62","#5c4038"][i%5]} stroke="#d3b887" strokeOpacity=".35"/> )}</g>)}
    <ellipse cx="470" cy="410" rx="380" ry="100" fill="url(#lamp-glow)"/>
    <path d="M70 365H830L900 470H0Z" fill="#5b3f30" stroke="#b28c60" strokeWidth="5"/>
    <path d="M520 350 610 260 660 285 590 370Z" fill="#d8c6a4"/><path d="M590 370 660 285 700 302 630 390Z" fill="#a78b63"/>
    <path d="M170 355 215 245 275 245 315 355Z" fill="#b28c60"/><path d="M190 265H300L280 230H210Z" fill="#d8b879"/>
    <path d="M242 228V185" stroke="#d8b879" strokeWidth="8"/><path d="M170 190Q240 125 315 190Z" fill="#d8b879"/><circle cx="242" cy="230" r="80" fill="url(#lamp-glow)"/>
    <text x="50" y="445" fill="#f0dfc2" fontSize="12" letterSpacing="4">THE READING ROOM / A PLACE FOR IDEAS</text>
  </svg>;
}

function WritingPage() {
  return <SiteChrome>
    <main className="mx-auto max-w-[1320px] pb-20 sm:pb-28">
      <motion.header initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="relative overflow-hidden border-b border-[#9a7b51]/35 pb-8 pt-28 sm:pt-36">
        <div className="grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-end"><div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#a17c4c]">The writing room · Volume I</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.82] tracking-[-.075em]">A room for<br/><em className="font-normal text-[#a17c4c]">thought.</em></h1></div><p className="max-w-md border-l border-[#a17c4c]/60 pl-5 font-display text-xl leading-[1.4] text-muted-foreground sm:text-2xl">Some ideas arrive quietly. The best ones ask us to stay a little longer.</p></div>
      </motion.header>
      <section className="relative my-8 overflow-hidden border border-[#9a7b51]/40 bg-[#292b24] shadow-[0_24px_65px_-40px_rgba(0,0,0,.65)] sm:my-12">
        <div className="absolute inset-0 opacity-90"><LibraryIllustration/></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1d211d]/90 via-[#1d211d]/50 to-transparent"/>
        <div className="relative flex min-h-[320px] max-w-xl flex-col justify-end p-6 text-[#f2e6d1] sm:min-h-[390px] sm:p-10 lg:p-14"><LibraryBig className="mb-auto h-6 w-6 text-[#d2b17b]"/><p className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#d2b17b]">The private library / Open shelves</p><h2 className="mt-3 font-display text-3xl leading-[1.05] tracking-[-.04em] sm:text-5xl">Read slowly.<br/><em>Think deeply.</em></h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#e2d6c4]/80">A growing notebook on markets, organisations, strategy and the questions that keep returning.</p></div>
      </section>
      <section className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
        <aside className="h-fit border border-[#9a7b51]/40 bg-[#e9dfca] p-5 text-[#43372b] shadow-[5px_6px_0_rgba(116,87,54,.12)] sm:p-7">
          <p className="font-mono text-[9px] uppercase tracking-[.2em] text-[#92734a]">Catalogue / 001</p><div className="my-5 border-y border-[#92734a]/40 py-5"><p className="font-display text-3xl italic">The notebook</p><p className="mt-2 text-xs leading-5 text-[#6f604d]">Three shelves. A hundred questions. No rush to fill them.</p></div><div className="flex items-center justify-between text-[9px] uppercase tracking-[.16em]"><span>Index of subjects</span><span>2026—</span></div>
          <div className="mt-5 flex gap-1.5">{themes.map(t=><span key={t.number} className="h-8 flex-1" style={{backgroundColor:t.spine}}/>)}</div>
          <p className="mt-5 text-[10px] leading-5 text-[#6f604d]">This catalogue describes themes, not published articles. Individual essays will be added when they are ready.</p>
        </aside>
        <div><div className="mb-5 flex items-end justify-between border-b border-[#9a7b51]/35 pb-4"><div><p className="text-[9px] font-semibold uppercase tracking-[.22em] text-[#a17c4c]">The shelves</p><h2 className="mt-2 font-display text-3xl tracking-[-.04em]">Choose a line of inquiry.</h2></div><span className="hidden font-mono text-[9px] text-muted-foreground sm:block">INDEX / 03 SUBJECTS</span></div>
          <div className="space-y-3">{themes.map((theme,i)=>{const Icon=theme.icon;return <motion.article key={theme.number} initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:i*.1}} className="group grid gap-4 border border-[#9a7b51]/35 bg-[color:var(--surface)] p-4 transition-all hover:-translate-y-1 hover:shadow-lg sm:grid-cols-[78px_1fr] sm:items-stretch sm:p-5">
            <div className="flex min-h-[110px] items-center justify-center text-[#f0e4cf] shadow-inner sm:min-h-0" style={{backgroundColor:theme.spine}}><div className="flex h-full flex-col items-center justify-between py-3"><span className="font-mono text-[9px] tracking-[.2em]">{theme.number}</span><Icon className="h-5 w-5"/><span className="text-[8px] uppercase tracking-[.18em]" style={{writingMode:"vertical-rl"}}>Collected notes</span></div></div>
            <div className="flex flex-col justify-center"><div className="flex items-center justify-between gap-3"><p className="text-[9px] uppercase tracking-[.18em] text-[#a17c4c]">{theme.note}</p><ArrowUpRight className="h-4 w-4 text-[#a17c4c] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div><h3 className="mt-2 font-display text-2xl tracking-[-.035em]">{theme.title}</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{theme.description}</p></div>
          </motion.article>})}</div>
        </div>
      </section>
      <section className="mt-10 border-t border-[#9a7b51]/35 pt-6"><p className="font-display text-2xl italic text-muted-foreground">“Clarity first. Frequency second.”</p><p className="mt-2 text-xs leading-6 text-muted-foreground">A note on publishing: this space will grow at the pace of considered work, not a content calendar.</p></section>
    </main>
  </SiteChrome>;
}
