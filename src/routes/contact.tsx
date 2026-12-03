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

function ContactPage() {
 return <SiteChrome>
  <main className="mx-auto max-w-[1320px]">
   <motion.header initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}} className="grid gap-8 border-b border-border pb-9 pt-28 sm:pt-36 lg:grid-cols-[1fr_.7fr] lg:items-end">
    <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Correspondence · Open channel</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Good things<br/><em className="font-normal text-muted-foreground">begin with hello.</em></h1></div>
    <p className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 font-display text-2xl leading-[1.3] sm:pl-7 sm:text-3xl">A thoughtful introduction, a useful question or a conversation worth having.</p>
   </motion.header>
   <section className="my-8 overflow-hidden border border-[#9b805b]/40 bg-[#272b25] sm:my-12"><div className="relative aspect-[16/6] min-h-[180px]"><img src="https://images.unsplash.com/photo-1455390582262-044c8427e7d4?auto=format&fit=crop&w=2000&q=88" alt="A handwritten note and fountain pen on a warm wooden writing desk" className="absolute inset-0 h-full w-full object-cover" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-r from-[#27231e]/65 via-transparent to-[#27231e]/25"/></div></section>
   <section className="grid gap-8 pb-8 lg:grid-cols-[.65fr_1.35fr]">
    <aside className="h-fit border border-[#9b805b]/40 bg-[#eee5d4] p-6 text-[#43372b]"><Feather className="h-5 w-5 text-[#8e3d32]"/><p className="mt-5 font-display text-3xl italic">Dear reader,</p><p className="mt-3 text-sm leading-7 text-[#6f604d]">For introductions, referrals or a conversation about mutual funds and markets. Email works best — I usually reply within two business days.</p><div className="mt-6 space-y-3 border-t border-[#92734a]/35 pt-5 text-[9px] font-semibold uppercase tracking-[.17em]"><p className="flex items-center gap-3"><Mail className="h-4 w-4"/> Email is preferred</p><p className="flex items-center gap-3"><MessageCircle className="h-4 w-4"/> A human conversation</p></div></aside>
    <div className="border border-border bg-[color:var(--surface)] p-4 sm:p-7"><Contact/></div>
   </section>
   <div className="border-t border-border pb-10 pt-6"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground"><ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--royal)]"/> Thank you for taking the time to write.</p></div>
  </main>
 </SiteChrome>;
}
