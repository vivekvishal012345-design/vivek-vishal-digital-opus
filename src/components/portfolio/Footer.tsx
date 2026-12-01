import { Linkedin, Mail, ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { navLinks } from "./Nav";

const EMAIL = "hello@vivekvishal.com";
const LINKEDIN = "https://www.linkedin.com/in/vivek-vishal-47867b203";
const primaryLinks = ["/", "/markets", "/writing", "/work"];

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-border sm:mt-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 h-96 w-96 rounded-full bg-[color:var(--royal)] opacity-[0.08] blur-[120px]" />
      <div className="container-x relative py-12 sm:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--royal)]">The conversation continues</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[.98] tracking-[-.055em] sm:text-5xl lg:text-6xl">
              Curious about something?
              <span className="block font-normal italic text-muted-foreground">Let's talk.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              A personal journal of markets, ideas, work and the questions worth following. If something here resonates, I'd be glad to hear from you.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[color:var(--royal)] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)] focus-visible:ring-offset-2">
                <Mail className="h-4 w-4" /> Write a note <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-foreground transition hover:border-[color:var(--royal)]/50 hover:text-[color:var(--royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)]">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-border pt-7 sm:gap-12 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Start somewhere</p>
              <ul className="mt-5 space-y-3.5">
                {navLinks.filter((link) => primaryLinks.includes(link.to)).map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-foreground/85 transition-colors hover:text-[color:var(--royal)] focus-visible:outline-none focus-visible:text-[color:var(--royal)]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Look a little closer</p>
              <ul className="mt-5 space-y-3.5">
                {navLinks.filter((link) => !primaryLinks.includes(link.to)).map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-muted-foreground transition-colors hover:text-[color:var(--royal)] focus-visible:outline-none focus-visible:text-[color:var(--royal)]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-[11px] text-muted-foreground sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Vivek Vishal</span>
            <span aria-hidden="true">·</span>
            <span>Independent personal journal</span>
          </div>
          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-foreground">{EMAIL}</a>
            <button type="button" onClick={scrollTop} aria-label="Back to top" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all hover:border-[color:var(--royal)]/50 hover:text-[color:var(--royal)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)]">
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
