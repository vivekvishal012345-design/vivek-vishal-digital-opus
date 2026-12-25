import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { reportSchema, REPORT_META, ACTIVE_PUBLISHABLE_TYPES } from "../src/lib/markets/schema";

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : entry.isFile() && entry.name.endsWith(".json") ? [path] : [];
  });
}

const files = walk("content/markets").sort();
if (!files.length) throw new Error("No market report JSON files found.");

let validated = 0;
for (const file of files) {
  const raw = JSON.parse(readFileSync(file, "utf8"));
  const report = reportSchema.parse(raw);
  const generatedAt = Date.parse(report.generatedAt);
  const asOf = Date.parse(report.asOf);
  if (asOf > generatedAt) throw new Error(`${file}: asOf is later than generatedAt`);
  if (generatedAt < Date.parse(report.session.checkedAt)) throw new Error(`${file}: generatedAt precedes session check`);
  for (const source of report.sources) {
    if (generatedAt < Date.parse(source.accessedAt)) throw new Error(`${file}: generatedAt precedes source access ${source.id}`);
  }
  for (const metric of report.metrics) {
    if (generatedAt < Date.parse(metric.capturedAt)) throw new Error(`${file}: generatedAt precedes metric capture ${metric.label}`);
    if (metric.baselineAt && generatedAt < Date.parse(metric.baselineAt)) throw new Error(`${file}: generatedAt precedes baseline ${metric.label}`);
    if (metric.baseline === null && metric.changeBps != null) throw new Error(`${file}: ${metric.label} has a delta without an independently observed baseline`);
  }
  const revisions = report.revisions.map((revision) => Date.parse(revision.at));
  if (revisions.some((value, index) => index > 0 && value <= revisions[index - 1])) {
    throw new Error(`${file}: revision timestamps are not strictly increasing`);
  }
  if (revisions.length && generatedAt < revisions[revisions.length - 1]) {
    throw new Error(`${file}: generatedAt precedes the latest revision`);
  }
  if ((ACTIVE_PUBLISHABLE_TYPES as readonly string[]).includes(report.type) && report.title && report.title !== REPORT_META[report.type].title) {
    throw new Error(`${file}: title does not match the active report type`);
  }
  validated += 1;
  console.log(`Validated ${report.type} ${report.date}: ${file}`);
}
console.log(`Market report schema and timestamp validation passed for ${validated} JSON files.`);
