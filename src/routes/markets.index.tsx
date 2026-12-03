import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Clock3, Command, ShieldCheck, Activity, Globe2, Layers3 } from "lucide-react";
import { ACTIVE_PUBLISHABLE_TYPES, HUB_NAME, REPORT_META } from "@/lib/markets/schema";
import { formatDate, formatIST, latestByType } from "@/lib/markets/reports";
import { marketsHead } from "@/lib/markets/head";
import { RecentReports } from "@/components/markets/RecentReports";

export const Route = createFileRoute("/markets/")({
  head: () => marketsHead(
    "/markets",
    HUB_NAME,
    "A daily research publication on Indian equities, macro signals and cross-asset risk. The Opening Brief each morning and The Market Review each evening.",
  ),
  component: MarketsOverview,
});

const researchPillars = [
  ["01", "Market structure", "Index movement, breadth, participation, volatility and leadership."],
  ["02", "Sector & earnings", "Sector rotation, relative strength, earnings quality and valuation context."],
  ["03", "Institutional flows", "FPI and domestic institutional activity, positioning and liquidity."],
  ["04", "Rates & currency", "RBI and Federal Reserve expectations, bond yields and USD/INR."],
  ["05", "Commodities", "Crude, precious metals and inputs shaping inflation and risk appetite."],
  ["06", "Global risk", "Overseas markets, policy signals, credit conditions and cross-asset correlations."],
] as const;

function MarketsOverview() {
  return (
    <div className="markets-terminal mx-auto max-w-[1440px]">
      <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65 }} className="terminal-hero relative overflow-hidden px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-12 lg:pt-16">
        <div className="terminal-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="terminal-orbit terminal-orbit-one" aria-hidden="true" />
        <div className="terminal-orbit terminal-orbit-two" aria-hidden="true" />
        <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }} className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--world-line)] pb-4">
            <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--royal)]">
              <span className="grid h-8 w-8 place-items-center border border-[color:var(--world-line)]"><Command className="h-4 w-4" /></span>
              <span>{HUB_NAME}</span>
            </div>
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="terminal-live-dot" /> Research system · India
            </div>
          </div>

          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.65 }} className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <p className="terminal-kicker">Independent market intelligence / 001</p>
              <h1 className="terminal-title mt-5 max-w-5xl">
                The market is<br /><span>never just</span> a number.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                A research system for understanding what moves Indian markets — and the capital flows, earnings, policy and global forces underneath.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#daily-editions" className="terminal-primary-link">Enter the research desk <ArrowDownRight className="h-4 w-4" /></a>
                <Link to="/markets/archive" className="terminal-secondary-link">Explore the archive <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>

            <aside className="terminal-console">
              <div className="flex items-center justify-between border-b border-[color:var(--world-line)] px-4 py-3">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em]">Publication protocol</span>
                <span className="text-[9px] text-muted-foreground">IST / UTC+05:30</span>
              </div>
              <div className="grid grid-cols-2">
                <div className="terminal-session border-r border-[color:var(--world-line)] p-4 sm:p-5">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Session 01</span>
                  <p className="mt-3 font-mono text-3xl tracking-tight sm:text-4xl">09:45</p>
                  <p className="mt-2 text-xs text-muted-foreground">The Opening Brief</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-[color:var(--royal)]"><span className="h-1.5 w-1.5 rounded-full bg-current" /> Morning edition</span>
                </div>
                <div className="terminal-session p-4 sm:p-5">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Session 02</span>
                  <p className="mt-3 font-mono text-3xl tracking-tight sm:text-4xl">18:00</p>
                  <p className="mt-2 text-xs text-muted-foreground">The Market Review</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-[color:var(--royal)]"><span className="h-1.5 w-1.5 rounded-full bg-current" /> Evening edition</span>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-[color:var(--world-line)] px-4 py-3 text-[10px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--royal)]" />
                Timestamped evidence. Explicit uncertainty. No invented figures.
              </div>
            </aside>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.6 }} className="terminal-statusbar mt-14 grid grid-cols-2 gap-px border border-[color:var(--world-line)] sm:grid-cols-4">
            <div><span>Coverage</span><strong>Indian equities</strong></div>
            <div><span>Perspective</span><strong>Macro to micro</strong></div>
            <div><span>Method</span><strong>Evidence first</strong></div>
            <div><span>Cadence</span><strong>Two daily editions</strong></div>
          </motion.div>
        </motion.div>
      </motion.header>

      <motion.section initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65 }} id="daily-editions" className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="terminal-kicker">01 / The daily intelligence cycle</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Two moments. One bigger picture.</h2>
          </div>
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"><Activity className="h-4 w-4 text-[color:var(--royal)]" /> Verified publication only</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {ACTIVE_PUBLISHABLE_TYPES.map((t, index) => {
            const meta = REPORT_META[t];
            const latest = latestByType(t);
            const morning = t === "opening-brief";
            const href = morning ? "/markets/opening-brief" : "/markets/market-review";
            return (
              <motion.div key={t} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: index * 0.12 }} whileHover={{ y: -4 }}>
                <Link to={href} className="terminal-edition group relative flex min-h-[26rem] flex-col overflow-hidden p-6 sm:p-8">
                  <div className="terminal-edition-mark" aria-hidden="true">{morning ? "01" : "02"}</div>
                  <div className="relative z-10 flex items-center justify-between border-b border-[color:var(--world-line)] pb-5">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]">{morning ? "Before the bell / Morning" : "After the close / Evening"}</span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[color:var(--royal)]" />
                  </div>
                  <div className="relative z-10 mt-8">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground"><Clock3 className="h-3.5 w-3.5" /> {meta.schedule}</div>
                    <h3 className="mt-4 max-w-xl font-display text-3xl leading-[1.04] tracking-tight sm:text-4xl">{meta.title}</h3>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">{meta.blurb}</p>
                  </div>
                  <div className="relative z-10 mt-auto border-t border-[color:var(--world-line)] pt-5">
                    {latest ? (
                      <>
                        <div className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Latest verified edition</div>
                        <div className="mt-2 font-mono text-xs">{formatDate(latest.date)} <span className="text-muted-foreground">· Data as of {formatIST(latest.asOf)}</span></div>
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground/80">{latest.conclusion}</p>
                      </>
                    ) : (
                      <>
                        <div className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Publication status</div>
                        <p className="mt-2 text-sm text-muted-foreground">No verified edition has been published yet.</p>
                      </>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7 }} className="terminal-research px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="terminal-kicker">02 / The research architecture</p>
            <h2 className="mt-3 max-w-md font-display text-4xl leading-[1.04] tracking-tight sm:text-5xl">A market is a system, not a headline.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">Six connected lenses. One disciplined view of the forces shaping price, participation and risk.</p>
            <div className="mt-8 flex items-center gap-3 border-t border-[color:var(--world-line)] pt-5 text-xs text-muted-foreground"><Layers3 className="h-4 w-4 text-[color:var(--royal)]" /> Cross-asset by design</div>
          </div>
          <div className="terminal-pillar-grid">
            {researchPillars.map(([number, title, detail]) => (
              <motion.article key={number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: Number(number) * 0.06 }} className="terminal-pillar group">
                <span className="font-mono text-[10px] text-[color:var(--royal)]">{number}</span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
                <span className="terminal-pillar-line" aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65 }} className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[.55fr_1.45fr] lg:gap-12">
          <div>
            <p className="terminal-kicker">03 / The record</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Recent research.</h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">A dated record of market sessions, observations and the evidence behind each view.</p>
            <Link to="/markets/archive" className="mt-6 inline-flex items-center gap-2 text-xs text-[color:var(--royal)] hover:underline">Open full archive <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
          <RecentReports />
        </div>
      </motion.section>

      <motion.footer initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="terminal-standard mx-5 mb-10 grid gap-4 p-5 sm:mx-8 sm:grid-cols-[auto_1fr] sm:p-7 lg:mx-12">
        <Globe2 className="h-5 w-5 text-[color:var(--royal)]" />
        <div>
          <h2 className="text-sm font-semibold">The editorial standard</h2>
          <p className="mt-2 max-w-4xl text-sm leading-7 text-muted-foreground">Reports are prepared with AI assistance from public sources. Figures are timestamped and sourced; facts, estimates and interpretation are distinguished. Missing information is labelled rather than invented. These are research notes, not investment advice.</p>
        </div>
      </motion.footer>
    </div>
  );
}
