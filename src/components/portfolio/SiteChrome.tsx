import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { WorldArtwork } from "./WorldArtwork";

function worldFor(pathname: string) {
  if (pathname.startsWith("/markets")) return "markets";
  if (pathname.startsWith("/fno-lab")) return "fno-lab";
  if (pathname.startsWith("/art-of-becoming")) return "art-of-becoming";
  if (pathname.startsWith("/writing")) return "writing";
  if (pathname.startsWith("/library")) return "library";
  if (pathname.startsWith("/photography")) return "photography";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/work")) return "work";
  if (pathname.startsWith("/now")) return "now";
  if (pathname.startsWith("/principles")) return "principles";
  if (pathname.startsWith("/contact")) return "contact";
  return "gateway";
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className={`world-shell world-${worldFor(pathname)} min-h-screen bg-background text-foreground`} data-world={worldFor(pathname)}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[color:var(--royal)] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <WorldArtwork world={worldFor(pathname)} />
      <motion.main
        id="main"
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
