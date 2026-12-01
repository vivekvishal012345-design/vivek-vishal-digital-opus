import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, ShieldCheck, TrendingUp } from "lucide-react";
import { ACTIVE_PUBLISHABLE_TYPES, HUB_NAME, REPORT_META } from "@/lib/markets/schema";
import { formatDate, formatIST, latestByType } from "@/lib/markets/reports";
import { marketsHead } from "@/lib/markets/head";
import { RecentReports } from "@/components/markets/RecentReports";

export const Route = createFileRoute("/markets/")({
  head: () =>
    marketsHead(
      "/markets",
      HUB_NAME,
      "A daily research desk on Indian markets: The Opening Brief each morning and The Market Review each evening. Timestamped and sourced.",
    ),
  component: MarketsOverview,
});

function MarketsOverview() {
  return (
    <div className="mx-auto max-w-5xl">
      <section className="relative overflow-hidden border-b border-border pb-10 pt-5 sm:pb-14">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[color:var(--royal)] opacity-[0.12] blur-[100px]" />
        <div className="relative">
          <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">
            <TrendingUp className="h-4 w-4" /> {HUB_NAME}
          </div>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.04] tracking-tight sm:text-6xl">
            Indian markets,<br className="hidden sm:block" /> read carefully.
          </h1>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end">
            <p className="max-w-2xl text-base leading-[1.8] text-muted-foreground sm:text-lg">
              A daily research desk for the forces moving Indian markets. Follow the opening signals, understand the close, and connect equities with the wider macro picture.
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Morning</div>
                <div className="mt-1 text-lg font-medium tabular">9:45 AM</div>
                <div className="text-xs text-muted-foreground">India time</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Evening</div>
                <div className="mt-1 text-lg font-medium tabular">6:00 PM</div>
                <div className="text-xs text-muted-foreground">India time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-9 sm:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">The daily editions</div>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-tight sm:text-3xl">Two lenses on the same market.</h2>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-[color:var(--royal)]" />
            Sources and timestamps matter
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {ACTIVE_PUBLISHABLE_TYPES.map((t) => {
            const meta = REPORT_META[t];
            const latest = latestByType(t);
            const morning = t === "opening-brief";
            const href = morning ? "/markets/opening-brief" : "/markets/market-review";
            return (
              <Link
                key={t}
                to={href}
                className="group relative flex min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-border bg-[color:var(--surface)] p-5 transition-all hover:-translate-y-1 hover:border-[color:var(--royal)]/50 sm:p-7"
              >
                <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[color:var(--royal)] opacity-[0.08] blur-[75px] transition-opacity group-hover:opacity-[0.16]" />
                <div className="relative flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">
                    {morning ? "01 / Before the bell" : "02 / After the close"}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[color:var(--royal)]" />
                </div>
                <div className="relative mt-8">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock3 className="h-3.5 w-3.5" /> {meta.schedule} IST
                  </div>
                  <h3 className="mt-3 max-w-md font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{meta.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{meta.blurb}</p>
                </div>
                <div className="relative mt-auto border-t border-border pt-5">
                  {latest ? (
                    <>
                      <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Latest verified edition</div>
                      <div className="mt-1 text-sm tabular">{formatDate(latest.date)} <span className="text-muted-foreground">· Data as of {formatIST(latest.asOf)}</span></div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/80">{latest.conclusion}</p>
                    </>
                  ) : (
                    <>
                      <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Publication status</div>
                      <p className="mt-1 text-sm text-muted-foreground">No verified edition has been published yet.</p>
                    </>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border py-9 sm:py-12">
        <RecentReports />
      </section>

      <section className="mb-8 rounded-2xl border border-border p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--royal)]" />
          <div>
            <h2 className="text-sm font-semibold">A note on how this desk works</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Reports are prepared with AI assistance from public sources. Figures are timestamped and sourced; facts, estimates, and interpretation are distinguished. Missing information is labelled rather than invented. These are research notes, not investment advice.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
