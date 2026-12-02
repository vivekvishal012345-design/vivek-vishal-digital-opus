import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Aperture, Camera, Image as ImageIcon } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/photography")({
  head: () => ({
    meta: [
      { title: "Photography — Vivek Vishal" },
      { name: "description", content: "A visual journal by Vivek Vishal — travel, cities and everyday scenes." },
      { property: "og:title", content: "Photography — Vivek Vishal" },
      { property: "og:description", content: "A visual journal of places, details and passing moments." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vivekvishal.com/photography" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/photography" }],
  }),
  component: PhotographyPage,
});

function PhotographyPage() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-[1320px] pb-16 sm:pb-24">
        <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative overflow-hidden border-b border-border pb-10 pt-28 sm:pb-16 sm:pt-36">
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[color:var(--royal)]">Photography · A visual journal</p>
              <h1 className="mt-6 font-display text-[clamp(3.8rem,9vw,8rem)] leading-[.84] tracking-[-.075em]">The art of<br /><em className="font-normal text-muted-foreground">noticing.</em></h1>
            </div>
            <div className="max-w-lg border-l border-[color:var(--royal)]/50 pl-5 sm:pl-7">
              <p className="font-display text-2xl leading-[1.3] tracking-[-.03em] sm:text-3xl">A photograph is a way of saying: this moment mattered.</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">A small collection of frames from travel, familiar streets and ordinary days. More visual diary than social feed.</p>
            </div>
          </div>
          <div className="mt-12 flex items-center justify-between border-t border-border pt-4 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground sm:mt-16">
            <span>Collected in passing</span><span>Places · Light · Details</span>
          </div>
        </motion.header>

        <section className="py-10 sm:py-14">
          <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
            <motion.div initial={{ opacity: 0, y: 36, scale: .985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }} className="relative flex min-h-[330px] flex-col justify-between overflow-hidden bg-[color:var(--surface)] p-6 sm:min-h-[460px] sm:p-9">
              <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(135deg, transparent 49.8%, color-mix(in srgb, var(--royal) 20%, transparent) 50%, transparent 50.2%), linear-gradient(45deg, transparent 49.8%, color-mix(in srgb, var(--royal) 14%, transparent) 50%, transparent 50.2%)", backgroundSize: "100% 100%" }} />
              <div className="relative flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.2em] text-[color:var(--royal)]">01 / The frame</span><Aperture className="h-5 w-5 text-[color:var(--royal)]" /></div>
              <div className="relative max-w-md"><p className="font-display text-3xl leading-[1.1] tracking-[-.04em] sm:text-4xl">A little more attention to the world outside the frame.</p><p className="mt-3 text-sm leading-6 text-muted-foreground">The first photographs will appear here when the collection is ready.</p></div>
            </motion.div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .65, delay: .12 }} className="flex min-h-[210px] flex-col justify-between border border-border p-6"><Camera className="h-5 w-5 text-[color:var(--royal)]" /><div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground">The approach</p><h2 className="mt-2 font-display text-2xl tracking-[-.035em]">Small, deliberate sets.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Only photographs worth keeping. No pressure to turn every day into content.</p></div></motion.div>
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .65, delay: .24 }} className="flex min-h-[210px] flex-col justify-between border border-border p-6"><ImageIcon className="h-5 w-5 text-[color:var(--royal)]" /><div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-muted-foreground">The collection</p><h2 className="mt-2 font-display text-2xl tracking-[-.035em]">Places and passing moments.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Travel, city textures, changing light and the details easy to walk past.</p></div></motion.div>
            </div>
          </div>
        </section>
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="border-t border-border pt-7"><p className="text-sm leading-7 text-muted-foreground">No stock imagery, borrowed photographs or invented memories. This gallery will be built from real frames, added with care.</p></motion.section>
      </main>
    </SiteChrome>
  );
}
