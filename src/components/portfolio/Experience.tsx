import { Section } from "./Section";
import { motion } from "framer-motion";

export const experienceItems = [
  {
    role: "Deputy Manager",
    company: "Mahindra Manulife Mutual Fund",
    period: "Oct 2026–Present",
    employmentType: "Full-time",
    points: [],
  },
  {
    role: "Assistant Manager",
    company: "DSP Mutual Fund",
    period: "Jun 2025–Oct 2026",
    employmentType: "Full-time",
    points: [],
  },
  {
    role: "Management Trainee",
    company: "DSP Mutual Fund",
    period: "Jun 2024–Jun 2025",
    employmentType: "Full-time",
    points: [],
  },
  {
    role: "Finance Intern",
    company: "Central Coalfields Limited",
    period: "Summer Internship",
    employmentType: "",
    points: [
      "Reviewed the cost structure across key operational heads.",
      "Worked on budget vs. actual variance analysis across departments.",
      "Presented findings and observations to the senior finance team at the close of the internship.",
    ],
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Roles."
      intro="Where I've worked, in short."
    >
      <div className="relative">
        <div
          className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-[color:var(--royal)]/70 via-border to-transparent sm:left-[9px]"
          aria-hidden="true"
        />
        <div className="space-y-5 sm:space-y-7">
          {experienceItems.map((it, i) => (
            <motion.article
              key={`${it.role}-${it.company}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 sm:pl-10"
            >
              <span
                className="absolute left-0 top-7 grid h-4 w-4 place-items-center rounded-full border border-[color:var(--royal)]/50 bg-background"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--royal)]" />
              </span>
              <div className="group rounded-xl border border-border bg-[color:var(--surface)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--royal)]/40 hover:shadow-[0_16px_50px_-32px_color-mix(in_srgb,var(--royal)_35%,transparent)] sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium tracking-tight transition-colors group-hover:text-[color:var(--royal)]">
                      {it.role}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{it.company}</p>
                  </div>
                  <div className="inline-flex w-fit shrink-0 items-center rounded-full border border-border px-3 py-1 text-[11px] font-medium tabular-nums text-muted-foreground">
                    {it.period}{it.employmentType ? ` · ${it.employmentType}` : ""}
                  </div>
                </div>
                {it.points.length > 0 && (
                  <ul className="mt-5 space-y-3 border-t border-border pt-5">
                    {it.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-[color:var(--royal)]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
