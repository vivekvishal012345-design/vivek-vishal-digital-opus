import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vivek Vishal" },
      { name: "description", content: "Get in touch with Vivek Vishal — for introductions, referrals or a conversation about mutual funds and markets." },
      { property: "og:title", content: "Contact — Vivek Vishal" },
      { property: "og:description", content: "For introductions, referrals or a good conversation about markets." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px]">
        <motion.header initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Correspondence · Open channel</p><h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">Good things<br /><em className="font-normal text-muted-foreground">begin with hello.</em></h1></div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7"><p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">A thoughtful introduction, a useful question or a conversation worth having.</p><p className="mt-4 text-sm leading-7 text-muted-foreground">For introductions, referrals, or a conversation about mutual funds and markets. Email works best — I usually reply within two business days.</p></div>
          </div>
          <div className="mt-12 grid gap-4 border-t border-border pt-5 sm:grid-cols-2 sm:pt-6">
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-[color:var(--royal)]" /><span className="text-[10px] font-semibold uppercase tracking-[.17em] text-muted-foreground">Email is preferred</span></div>
            <div className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-[color:var(--royal)]" /><span className="text-[10px] font-semibold uppercase tracking-[.17em] text-muted-foreground">A human conversation, always</span></div>
          </div>
        </motion.header>
        <Contact />
        <div className="border-t border-border pb-10 pt-6"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-muted-foreground"><ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--royal)]" /> Thank you for taking the time to write.</p></div>
      </main>
    </SiteChrome>
  );
}
