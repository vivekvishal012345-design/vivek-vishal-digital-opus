import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { reportSchema } from "../src/lib/markets/schema";

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : entry.isFile() && entry.name.endsWith(".json") ? [path] : [];
  });
}

const files = walk("content/markets").sort();
if (!files.length) throw new Error("No market report JSON files found.");
const todayIst = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
const todayStart = new Date(`${todayIst}T00:00:00+05:30`).getTime();
const strictCutoff = todayStart - 24 * 60 * 60 * 1000;

let validated = 0;
let historicalWarnings = 0;
for (const file of files) {
  const raw = JSON.parse(readFileSync(file, "utf8"));
  const report = reportSchema.parse(raw);
  const generatedAt = Date.parse(report.generatedAt);
  const asOf = Date.parse(report.asOf);
  const recent = Date.parse(`${report.date}T00:00:00+05:30`) >= strictCutoff;
  const issues: string[] = [];
  if (asOf > generatedAt) issues.push("asOf is later than generatedAt");
  if (generatedAt < Date.parse(report.session.checkedAt)) issues.push("generatedAt precedes session check");
  for (const source of report.sources) {
    if (generatedAt < Date.parse(source.accessedAt)) issues.push(`generatedAt precedes source access ${source.id}`);
  }
  for (const metric of report.metrics) {
    if (generatedAt < Date.parse(metric.capturedAt)) issues.push(`generatedAt precedes metric capture ${metric.label}`);
    if (metric.baselineAt && generatedAt < Date.parse(metric.baselineAt)) issues.push(`generatedAt precedes baseline ${metric.label}`);
    if (metric.baseline === null && metric.changeBps != null) issues.push(`${metric.label} has a delta without an independently observed baseline`);
  }
  const revisions = report.revisions.map((revision) => Date.parse(revision.at));
  if (revisions.some((value, index) => index > 0 && value <= revisions[index - 1])) {
    issues.push("revision timestamps are not strictly increasing");
  }
  if (revisions.length && generatedAt < revisions[revisions.length - 1]) {
    issues.push("generatedAt precedes the latest revision");
  }
  if (issues.length && recent) {
    throw new Error(`${file}: ${issues.join("; ")}`);
  }
  if (issues.length) {
    historicalWarnings += 1;
    console.warn(`Historical timestamp QA warning — ${file}: ${issues.join("; ")}`);
  }
  validated += 1;
  console.log(`Validated ${report.type} ${report.date}: ${file}`);
}
console.log(`Market report Zod schema passed for ${validated} JSON files; ${historicalWarnings} older report(s) have timestamp QA warnings.`);
