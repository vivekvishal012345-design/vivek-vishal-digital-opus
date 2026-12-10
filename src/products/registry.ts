/**
 * Product boundaries for the Vivek Vishal ecosystem.
 *
 * This registry describes ownership and routing; it does not imply that a
 * product is independently deployable yet. See docs/architecture/product-boundaries.md.
 */
export type ProductId = "markets-desk" | "fno-lab" | "art-of-becoming";
export type ProductLifecycle = "active" | "planned";

export interface ProductDefinition {
  id: ProductId;
  name: string;
  basePath: string;
  world: string;
  lifecycle: ProductLifecycle;
  /** Shared shell today; future products may supply a standalone shell. */
  shell: "site-chrome" | "product-owned";
  /** Code ownership boundary; keep feature logic inside this area. */
  sourceRoot: string;
  /** A future independent deployment is a goal, not a current capability. */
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
    sourceRoot: "src/routes/markets* and src/components/markets",
    extractionReady: false,
  },
  {
    id: "fno-lab",
    name: "F&O Lab",
    basePath: "/fno-lab",
    world: "fno-lab",
    lifecycle: "active",
    shell: "site-chrome",
    sourceRoot: "src/routes/fno-lab.tsx",
    extractionReady: false,
  },
  {
    id: "art-of-becoming",
    name: "The Art of Becoming",
    basePath: "/becoming",
    world: "becoming",
    lifecycle: "planned",
    shell: "product-owned",
    sourceRoot: "src/products/art-of-becoming (planned)",
    extractionReady: false,
  },
] as const;

export function productForPath(pathname: string): ProductDefinition | undefined {
  return products
    .filter((product) => product.lifecycle === "active")
    .sort((a, b) => b.basePath.length - a.basePath.length)
    .find(({ basePath }) => pathname === basePath || pathname.startsWith(`${basePath}/`));
}
