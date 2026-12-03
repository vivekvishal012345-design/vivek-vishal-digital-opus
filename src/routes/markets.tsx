import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/markets")({
  component: MarketsLayout,
});

const tabs = [
  { to: "/markets", label: "Overview" },
  { to: "/markets/opening-brief", label: "Opening Brief" },
  { to: "/markets/market-review", label: "Market Review" },
  { to: "/markets/archive", label: "Archive" },
] as const;

function MarketsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") || "/" });
  const active = (to: string) => (to === "/markets" ? pathname === to : pathname === to || pathname.startsWith(to + "/"));
  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-28">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="container-x">
          <div className="terminal-localnav-label">Research desk <span>/ Navigate the publication</span></div>
          <nav aria-label="Markets sections" className="terminal-localnav -mx-4 overflow-x-auto border-b border-border px-4 sm:mx-0 sm:px-0">
            <ul className="flex min-w-max gap-1">
              {tabs.map((t) => (
                <motion.li key={t.to} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: tabs.indexOf(t) * 0.05 }}>
                  <Link
                    to={t.to}
                    aria-current={active(t.to) ? "page" : undefined}
                    className={`-mb-px inline-block border-b-2 px-3 py-3 text-sm transition-colors ${
                      active(t.to)
                        ? "border-[color:var(--royal)] text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
        </motion.div>
        <div className="container-x pb-24 pt-10 sm:pt-14">
          <Outlet />
        </div>
      </div>
    </SiteChrome>
  );
}
