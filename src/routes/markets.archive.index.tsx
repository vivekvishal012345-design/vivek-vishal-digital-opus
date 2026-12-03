import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { formatDate, reportsByDate } from "@/lib/markets/reports";
import { ReportListItem } from "@/components/markets/Report";
import { marketsHead } from "@/lib/markets/head";
import { useState } from "react";
import { ACTIVE_PUBLISHABLE_TYPES, LEGACY_READABLE_TYPES, REPORT_META } from "@/lib/markets/schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Archive, CalendarDays, FileText } from "lucide-react";

export const Route = createFileRoute("/markets/archive/")({
  head: () => marketsHead("/markets/archive", "Markets Archive — Vivek Vishal", "Every published Opening Brief and Market Review, by date."),
  component: ArchivePage,
});

function ArchivePage() {
  const [filter, setFilter] = useState("all");
  const all = reportsByDate();
  const present = new Set(all.flatMap((g) => g.items.map((r) => r.type)));
  const filterTypes = [...ACTIVE_PUBLISHABLE_TYPES, ...LEGACY_READABLE_TYPES.filter((t) => present.has(t))];
  const groups = all.map((g) => ({ ...g, items: g.items.filter((r) => filter === "all" || r.type === filter) })).filter((g) => g.items.length);
  const count = groups.reduce((n, group) => n + group.items.length, 0);

  return (
    <div className="terminal-archive mx-auto max-w-5xl">
      <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="terminal-archive-hero">
        <div className="terminal-archive-kicker"><Archive className="h-4 w-4" /> Research library / Historical record</div>
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h1 className="font-display text-5xl tracking-tight sm:text-7xl">The archive<span>.</span></h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">A chronological record of published market intelligence. Every edition remains tied to its session date, timestamp and cited evidence.</p>
          </div>
          <div className="terminal-archive-count"><strong>{count.toString().padStart(2, "0")}</strong><span>Published reports</span></div>
        </div>
      </motion.header>

      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }} className="terminal-archive-toolbar mt-10" aria-label="Archive controls">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-4 w-4 text-[color:var(--royal)]" />
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em]">Browse by edition</p><p className="mt-1 text-xs text-muted-foreground">Newest first · Times in IST</p></div>
        </div>
        <div className="w-full sm:w-64">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger aria-label="Filter reports"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All reports</SelectItem>{filterTypes.map((t) => <SelectItem key={t} value={t}>{REPORT_META[t].title}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </motion.section>

      {groups.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="terminal-archive-empty mt-8"><FileText className="mx-auto h-7 w-7 text-[color:var(--royal)]" /><p className="mt-4 font-display text-2xl">No editions in this view.</p><p className="mt-2 text-sm text-muted-foreground">Choose another publication type or return when a report is published.</p></motion.div>
      ) : (
        <div className="terminal-archive-list mt-8">
          {groups.map((g, index) => (
            <motion.section key={g.date} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.2) }} className="terminal-archive-day">
              <div className="terminal-archive-date"><span>Session {String(index + 1).padStart(2, "0")}</span><h2>{formatDate(g.date)}</h2><small>{g.date}</small></div>
              <div className="terminal-archive-items divide-y divide-[color:var(--world-line)]">
                {g.items.map((r) => <ReportListItem key={r.type} report={r} />)}
              </div>
            </motion.section>
          ))}
        </div>
      )}
      <p className="mt-10 border-t border-[color:var(--world-line)] pt-5 text-xs leading-6 text-muted-foreground">The archive lists verified published reports only. Historical entries are not silently rewritten; revisions are identified within each report.</p>
    </div>
  );
}
