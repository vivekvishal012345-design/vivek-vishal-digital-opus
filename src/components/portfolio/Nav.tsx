import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useTheme } from "@/hooks/use-theme";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/markets", label: "Markets Desk" },
  { to: "/writing", label: "Writing" },
  { to: "/work", label: "Work" },
  { to: "/library", label: "The Library" },
  { to: "/photography", label: "Photography" },
  { to: "/projects", label: "Projects" },
  { to: "/now", label: "Now" },
  { to: "/principles", label: "Principles" },
  { to: "/contact", label: "Correspondence" },
] as const;

const primaryLinks = ["/", "/markets", "/writing", "/work"];

export function Nav() {
  const { theme, toggle, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isMarketsWorld = pathname.startsWith("/markets");
  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-[color:var(--royal)]"
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open ? isMarketsWorld ? "border-b border-[color:var(--world-line)] bg-[color:var(--background)]/85 backdrop-blur-xl" : "glass border-b border-border" : "bg-transparent"
        }`}
      >
        <nav className="container-x flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 font-display text-lg tracking-tight"
          >
            <span className="grid h-8 w-8 place-items-center rounded-md bg-[color:var(--royal)] text-white font-semibold">V</span>
            <span className="hidden sm:inline">Vivek Vishal</span>
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.filter((l) => primaryLinks.includes(l.to)).map((l) => {
              const active = isActive(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-[color:var(--accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex min-w-0 items-center gap-2">
            {isMarketsWorld && (
              <span className="hidden items-center gap-2 border-l border-[color:var(--world-line)] pl-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[color:var(--royal)] xl:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-current" /> Intelligence Terminal
              </span>
            )}
            {mounted && (
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all hover:bg-accent active:scale-95"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close site menu" : "Explore the site"}
              aria-expanded={open}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border px-3 text-sm transition-all hover:bg-accent active:scale-95"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">Explore</span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-16 z-40"
          >
            <div className="absolute inset-0 glass border-t border-border" />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="container-x relative grid max-h-[calc(100dvh-4rem)] grid-cols-1 gap-1 overflow-y-auto py-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-1 lg:max-w-5xl lg:gap-x-16 lg:py-10"
            >
              <div className="mb-3 sm:col-span-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--royal)]">Explore</div>
                <p className="mt-2 font-display text-2xl tracking-tight sm:text-3xl">A little of everything. Nothing in the way.</p>
              </div>
              {navLinks.map((l, i) => {
                const active = isActive(l.to);
                return (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.025 }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-b border-border px-2 py-3 text-base transition-colors ${
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {l.label}
                      <span className="flex items-center gap-3">
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--royal)]" />}
                        <span aria-hidden="true" className="text-muted-foreground">↗</span>
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
