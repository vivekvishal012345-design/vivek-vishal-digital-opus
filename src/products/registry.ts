/**
 * Product boundaries for the Vivek Vishal ecosystem.
 *
 * This registry describes the current route and code ownership boundaries.
 * It does not imply independent deployment; all products still share the
 * parent TanStack Start application and GitHub Pages release.
 */
export type ProductId = "markets-desk" | "fno-lab" | "art-of-becoming";
export type ProductLifecycle = "active";

export interface ProductDefinition {
  id: ProductId;
  name: string;
  basePath: string;
  world: string;
  lifecycle: ProductLifecycle;
  /** The current shared shell; extraction is a separate future project. */
  shell: "site-chrome";
  /** Current implementation locations, including shared integration points. */
  sourceRoot: string;
  /** All products still share the parent build and deployment. */
  extractionReady: false;
}

export const products: readonly ProductDefinition[] = [
  {
    id: "markets-desk",
    name: "Markets Desk",
    basePath: "/markets",
    world: "markets",
    lifecycle: "active",
    shell: "site-chrome",
    sourceRoot: "src/routes/markets.tsx and src/routes/markets/*; market-specific components, libraries and content",
    extractionReady: false,
  },
  {
    id: "fno-lab",
    name: "F&O Lab",
    basePath: "/fno-lab",
    world: "fno-lab",
    lifecycle: "active",
    shell: "site-chrome",
    sourceRoot: "src/products/fno-lab/model.ts (scenario fixtures and display helpers); src/routes/fno-lab.tsx (screen composition and interaction pending further extraction); F&O styles in src/styles.css",
    extractionReady: false,
  },
  {
    id: "art-of-becoming",
    name: "The Art of Becoming",
    basePath: "/art-of-becoming",
    world: "art-of-becoming",
    lifecycle: "active",
    shell: "site-chrome",
    sourceRoot: "src/routes/art-of-becoming.tsx; .aob styles in src/styles.css; navigation and world artwork in src/components/portfolio",
    extractionReady: false,
  },
] as const;

/**
 * Resolve the most specific active product route.
 * Route matching is boundary-aware, so /markets-old cannot match /markets.
 */
export function productForPath(pathname: string): ProductDefinition | undefined {
  return products
    .slice()
    .sort((a, b) => b.basePath.length - a.basePath.length)
    .find(({ basePath }) => pathname === basePath || pathname.startsWith(`${basePath}/`));
}
