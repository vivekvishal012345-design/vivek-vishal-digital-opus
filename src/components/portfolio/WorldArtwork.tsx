import { motion, useReducedMotion } from "framer-motion";

type WorldArtworkProps = { world: string };

export function WorldArtwork({ world }: WorldArtworkProps) {
  if (world === "gateway") return null;
  const reduceMotion = useReducedMotion();
  const spin = reduceMotion ? {} : { rotate: 360 };
  const line = { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 } };
  const paths: Record<string, string[]> = {
    "art-of-becoming": ["M250 72 C348 72 428 152 428 250 C428 348 348 428 250 428 C152 428 72 348 72 250 C72 152 152 72 250 72 Z", "M250 115 C325 115 385 175 385 250 C385 325 325 385 250 385 C175 385 115 325 115 250 C115 175 175 115 250 115 Z", "M250 72 V115 M428 250 H385 M250 428 V385 M72 250 H115", "M250 250 L250 178 M250 250 L310 290"],
    "fno-lab": ["M90 330 V210 H150 V330 M190 290 V145 H250 V290 M290 245 V90 H350 V245", "M65 360 H435", "M120 165 H120 M220 100 H220 M320 55 H320"],
    markets: ["M72 250 L145 214 L208 228 L274 145 L337 168 L420 72", "M72 286 H430", "M72 72 V286"],
    writing: ["M250 250 C130 240 130 95 250 82 C380 68 420 225 310 292 C200 360 95 280 110 170", "M250 250 C205 205 220 150 265 145 C320 140 340 205 300 230"],
    library: ["M105 95 H395 V330 H105 Z", "M145 135 H355", "M145 175 H355", "M145 215 H330", "M145 255 H355", "M180 95 V330", "M320 95 V330"],
    photography: ["M250 65 C350 65 435 150 435 250 C435 350 350 435 250 435 C150 435 65 350 65 250 C65 150 150 65 250 65 Z", "M250 120 L340 170 L340 275 L250 330 L160 275 L160 170 Z", "M250 120 V65 M340 170 L435 150 M340 275 L405 350 M160 275 L95 350 M160 170 L95 150"],
    projects: ["M90 90 H410 V410 H90 Z", "M90 197 H410 M90 303 H410 M197 90 V410 M303 90 V410", "M90 410 L197 303 L303 197 L410 90"],
    work: ["M115 100 V400", "M115 135 H245 L305 195 H400", "M115 265 H245 L305 325 H400", "M115 395 H400"],
    contact: ["M90 140 H410 V360 H90 Z", "M90 145 L250 275 L410 145", "M90 355 L205 250 M410 355 L295 250"],
    now: ["M250 70 A180 180 0 1 1 249.9 70", "M250 120 A130 130 0 1 0 250.1 120", "M250 250 L340 160"],
    principles: ["M100 100 H400 V400 H100 Z", "M140 160 H360 M140 220 H330 M140 280 H360 M140 340 H300"],
  };
  const drawing = paths[world] ?? paths.writing;
  return (
    <div className="world-artwork" aria-hidden="true">
      <motion.svg viewBox="0 0 500 500" className="h-full w-full overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.2">
        <motion.circle cx="250" cy="250" r="218" strokeDasharray="2 11" opacity=".35"
          animate={spin} transition={{ duration: 100, repeat: Infinity, ease: "linear" }} />
        <motion.circle cx="250" cy="250" r="185" opacity=".25" strokeDasharray="1 6"
          animate={reduceMotion ? {} : { rotate: -360 }} transition={{ duration: 75, repeat: Infinity, ease: "linear" }} />
        <motion.g initial="initial" animate="animate" variants={{ initial: {}, animate: { transition: { staggerChildren: .18, delayChildren: .25 } } }}>
          {drawing.map((d, i) => (
            <motion.path key={i} d={d} variants={line} transition={{ duration: 1.5, ease: [.22, 1, .36, 1] }}
              stroke={i === 0 ? "var(--royal)" : "currentColor"} opacity={i === 0 ? .85 : .35} strokeWidth={i === 0 ? 1.7 : 1} />
          ))}
        </motion.g>
        <motion.circle cx="250" cy="250" r="5" fill="var(--royal)" stroke="none"
          animate={reduceMotion ? {} : { scale: [1, 1.45, 1], opacity: [.55, 1, .55] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      </motion.svg>
    </div>
  );
}
