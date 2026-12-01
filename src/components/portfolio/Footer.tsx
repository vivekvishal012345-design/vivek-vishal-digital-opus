import { Linkedin, Mail, ArrowUp } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { navLinks } from "./Nav";

const EMAIL = "hello@vivekvishal.com";
const LINKEDIN = "https://www.linkedin.com/in/vivek-vishal-47867b203";
const primaryLinks = ["/", "/markets", "/writing", "/work"];

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-border sm:mt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[-8rem] h-80 w-80 rounded-full bg-[color:var(--royal)] opacity-[0.07] blur-[110px]"
      />
      <div className="container-x relative py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 font-display text-xl tracking-tight">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-[color:var(--royal)] text-white font-semibold">
                V
              </span>
              Vivek Vishal
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A long-term personal site — writing, work, and the things I return to.
              Built to grow slowly, one section at a time.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--royal)] px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-foreground transition hover:border-[color:var(--royal)]/50 hover:text-[color:var(--royal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Start here
              </p>
              <ul className="mt-5 space-y-3">
                {navLinks.filter((link) => primaryLinks.includes(link.to)).map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground/80 transition-colors hover:text-[color:var(--royal)] focus-visible:outline-none focus-visible:text-[color:var(--royal)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Explore more
              </p>
              <ul className="mt-5 space-y-3">
                {navLinks.filter((link) => !primaryLinks.includes(link.to)).map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground transition-colors hover:text-[color:var(--royal)] focus-visible:outline-none focus-visible:text-[color:var(--royal)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vivek Vishal.</p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <a
              href={`mailto:${EMAIL}`}
              className="transition-colors hover:text-foreground"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all hover:border-[color:var(--royal)]/50 hover:text-[color:var(--royal)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
