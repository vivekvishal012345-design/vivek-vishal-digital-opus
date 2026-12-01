import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, ShieldCheck, TrendingUp } from "lucide-react";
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

function MarketsOverview() {
  return (
    <div className="mx-auto max-w-[1320px]">
      <header className="relative overflow-hidden border-b border-border pb-10 pt-7 sm:pb-14 sm:pt-10">
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[color:var(--royal)] opacity-[0.10] blur-[110px]" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            <span className="inline-flex items-center gap-2 text-[color:var(--royal)]"><TrendingUp className="h-4 w-4" /> {HUB_NAME}</span>
            <span>Research · India · Daily editions</span>
          </div>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">A publication for the curious investor</p>
              <h1 className="mt-4 max-w-4xl font-display text-[clamp(3.5rem,8vw,7.5rem)] font-medium leading-[.88] tracking-[-.075em]">
                The market is<br /><em className="font-normal text-[color:var(--royal)]">never just</em> a number.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-[1.85] text-muted-foreground sm:text-lg">
                A daily research journal connecting price action to the forces beneath it — earnings, liquidity, policy, positioning and global risk.
              </p>
            </div>
            <aside className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">The publishing rhythm</p>
              <div className="mt-5 grid grid-cols-2 gap-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Before the bell</span>
                  <p className="mt-2 font-display text-3xl tracking-tight">09:45</p>
                  <p className="mt-1 text-xs text-muted-foreground">The Opening Brief · IST</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">After the close</span>
                  <p className="mt-2 font-display text-3xl tracking-tight">18:00</p>
                  <p className="mt-1 text-xs text-muted-foreground">The Market Review · IST</p>
                </div>
              </div>
              <div className="mt-6 border-t border-border pt-4 text-xs leading-6 text-muted-foreground">
                Each edition is timestamped. Missing data is disclosed, not filled with guesswork.
              </div>
            </aside>
          </div>
        </div>
      </header>

      <section className="py-10 sm:py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]">The daily editions</p>
            <h2 className="mt-2 font-display text-3xl tracking-[-0.04em] sm:text-4xl">Two moments. One bigger picture.</h2>
          </div>
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground"><ShieldCheck className="h-4 w-4 text-[color:var(--royal)]" /> Evidence before opinion</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {ACTIVE_PUBLISHABLE_TYPES.map((t) => {
            const meta = REPORT_META[t];
            const latest = latestByType(t);
            const morning = t === "opening-brief";
            const href = morning ? "/markets/opening-brief" : "/markets/market-review";
            return (
              <Link key={t} to={href} className="group relative flex min-h-[25rem] flex-col overflow-hidden border border-border bg-[color:var(--surface)] p-6 transition-all hover:-translate-y-1 hover:border-[color:var(--royal)]/60 sm:p-8 lg:p-9">
                <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-[color:var(--royal)] opacity-[0.07] blur-[80px] transition-opacity group-hover:opacity-[0.15]" />
                <div className="relative flex items-center justify-between border-b border-border pb-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">{morning ? "Edition 01 / The opening" : "Edition 02 / The close"}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <div className="relative mt-8">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"><Clock3 className="h-3.5 w-3.5" /> {meta.schedule} IST</div>
                  <h3 className="mt-4 max-w-md font-display text-3xl leading-[1.04] tracking-[-0.04em] sm:text-4xl">{meta.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{meta.blurb}</p>
                </div>
                <div className="relative mt-auto border-t border-border pt-5">
                  {latest ? (
                    <>
                      <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Latest verified edition</div>
                      <div className="mt-2 text-sm tabular">{formatDate(latest.date)} <span className="text-muted-foreground">· Data as of {formatIST(latest.asOf)}</span></div>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground/80">{latest.conclusion}</p>
                    </>
                  ) : (
                    <>
                      <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Publication status</div>
                      <p className="mt-2 text-sm text-muted-foreground">No verified edition has been published yet.</p>
                    </>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]">The research lens</p>
            <h2 className="mt-3 max-w-sm font-display text-3xl leading-[1.05] tracking-[-0.045em] sm:text-4xl">A market is a system, not a headline.</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">The desk looks for connections between price, participation, capital flows and the wider economic setting. No single indicator is treated as the whole story.</p>
          </div>
          <div className="grid border-l border-t border-border sm:grid-cols-2">
            {[
              ["01", "Market structure", "Index movement, breadth, participation, volatility and leadership."],
              ["02", "Sector & earnings", "Sector rotation, relative strength, earnings quality and valuation context."],
              ["03", "Institutional flows", "FPI and domestic institutional activity, positioning and liquidity."],
              ["04", "Rates & currency", "RBI and Federal Reserve expectations, bond yields and USD/INR."],
              ["05", "Commodities", "Crude, precious metals and other inputs that shape inflation and risk appetite."],
              ["06", "Global risk", "Overseas markets, policy signals, credit conditions and cross-asset correlations."],
            ].map(([number, title, detail]) => (
              <div key={number} className="group border-b border-r border-border p-5 transition-colors hover:bg-[color:var(--surface)] sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[color:var(--royal)]">{number}</span>
                  <span className="h-px w-8 bg-[color:var(--royal)]/50 transition-all group-hover:w-12" />
                </div>
                <h3 className="mt-6 font-display text-xl tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border py-9 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[.55fr_1.45fr] lg:gap-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--royal)]">The archive</p>
            <h2 className="mt-2 font-display text-3xl tracking-[-0.04em]">Recent research.</h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">A growing record of market sessions, observations and the evidence behind each view.</p>
          </div>
          <RecentReports />
        </div>
      </section>

      <section className="my-9 grid gap-5 border border-border p-5 sm:my-12 sm:grid-cols-[auto_1fr] sm:items-start sm:p-7">
        <ShieldCheck className="h-5 w-5 text-[color:var(--royal)]" />
        <div>
          <h2 className="text-sm font-semibold">The editorial standard</h2>
          <p className="mt-2 max-w-4xl text-sm leading-7 text-muted-foreground">
            Reports are prepared with AI assistance from public sources. Figures are timestamped and sourced; facts, estimates and interpretation are distinguished. Missing information is labelled rather than invented. These are research notes, not investment advice.
          </p>
        </div>
      </section>
    </div>
  );
}
