import { motion } from "framer-motion";
import { ArrowUpRight, CircleDashed } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface Props {
  note: string;
  children?: ReactNode;
}

export function ComingSoon({ note, children }: Props) {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative isolate overflow-hidden border-y border-border py-10 sm:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[color:var(--royal)] opacity-[0.09] blur-[110px]"
          />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center lg:gap-16">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">
                <CircleDashed className="h-4 w-4" strokeWidth={1.6} />
                Taking shape
              </div>
              <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Good things deserve a little room to develop.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-[1.8] text-muted-foreground sm:text-lg">
                {note}
              </p>
              {children && <div className="mt-7">{children}</div>}
              <Link
                to="/"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--royal)] transition-colors hover:text-foreground"
              >
                Return to the homepage
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative hidden aspect-square max-w-[17rem] items-center justify-center justify-self-center lg:flex">
              <div className="absolute inset-0 rounded-full border border-border" />
              <div className="absolute inset-7 rounded-full border border-dashed border-[color:var(--royal)]/35" />
              <div className="absolute inset-14 rounded-full border border-border" />
              <div className="absolute h-px w-full rotate-45 bg-border" />
              <div className="absolute h-px w-full -rotate-45 bg-border" />
              <div className="relative grid h-20 w-20 place-items-center rounded-full border border-[color:var(--royal)]/30 bg-background shadow-[0_0_70px_color-mix(in_srgb,var(--royal)_18%,transparent)]">
                <span className="font-display text-3xl text-[color:var(--royal)]">V.</span>
              </div>
              <span className="absolute right-5 top-8 h-2 w-2 rounded-full bg-[color:var(--royal)]" />
              <span className="absolute bottom-8 left-7 h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
