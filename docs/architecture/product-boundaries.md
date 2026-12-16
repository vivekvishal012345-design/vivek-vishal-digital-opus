# Product boundary architecture

Status: foundation in progress

## Decision

Keep vivekvishal.com as the parent identity for now. Treat Markets Desk, F&O Lab and The Art of Becoming as distinct products with explicit route, visual and code-ownership boundaries. Do not describe them as independently deployable until they have separate application builds and release workflows.

## Current architecture

The repository currently contains one TanStack Start application, one global stylesheet, one shared navigation/footer shell, one Vite prerender configuration and one GitHub Pages deployment to vivekvishal.com. A distinct route or visual theme is not an independently deployable application.

- **Markets Desk** is an active product section with its own route hierarchy, local research navigation and market-specific reports/components. It still renders inside SiteChrome and shares the parent build and deployment.
- **F&O Lab** is an active product section at /fno-lab. Its simulator UI/state is concentrated in src/routes/fno-lab.tsx, with its visual world in shared stylesheet/artwork integration. It still imports SiteChrome and shares global styles, navigation, build and deployment.
- **The Art of Becoming** is an active product section at /art-of-becoming. Its page is implemented in src/routes/art-of-becoming.tsx, with .aob styling in src/styles.css and shared navigation/world-artwork integration. It still uses SiteChrome and the parent build/deployment.
- **/principles** remains a separate personal philosophy page; it is not the Art of Becoming product.

The src/products/registry.ts file is the ownership catalogue for these three active product routes. It records each product's route, visual world, current shell and implementation locations. It deliberately marks every product as not extraction-ready.

## F&O Lab extraction progress

The first domain-boundary step moves generated replay scenarios, price-path fixtures, strike offsets and number formatting into `src/products/fno-lab/model.ts`. The route consumes these through a product-owned module instead of defining its domain fixtures inline. The route still owns presentation, interaction state and the shared SiteChrome adapter; this is an intentional incremental seam, not a claim of independent build or deployment.

## Product boundaries

| Product | Route | Current implementation ownership | Current shell |
|---|---|---|---|
| Markets Desk | /markets | src/routes/markets.tsx and nested market routes; market-specific components, libraries and content | Shared SiteChrome |
| F&O Lab | /fno-lab | src/products/fno-lab/model.ts for fixtures/helpers; src/routes/fno-lab.tsx for screen and interaction; F&O styles and world artwork integration | Shared SiteChrome |
| The Art of Becoming | /art-of-becoming | src/routes/art-of-becoming.tsx; .aob styles and shared navigation/world artwork integration | Shared SiteChrome |

## Rules for new work

1. Put product-specific UI, domain logic, schemas, tests and data adapters under that product's source boundary. Avoid adding product logic to the homepage or generic portfolio components.
2. Shared components must remain genuinely generic. A product must not depend on another product's internal components or private data structures.
3. Keep route entry points thin over time. They should compose product-owned screens and adapters rather than become the permanent home of all business logic.
4. Keep product-specific styles scoped under a product/world namespace. Do not let one product's visual rules leak into another.
5. Treat shared navigation and the parent shell as adapters. Product content should not need to know the details of the parent's global navigation, footer or homepage.
6. Keep data access behind product-owned interfaces. Do not couple product logic directly to a future shared database schema. Record data ownership, retention and export requirements before adding accounts or persistence.
7. Avoid cross-product imports. If functionality is truly shared, move it to an explicitly named shared package/module with a stable public interface.
8. Do not introduce authentication, payments, databases, background jobs or external services merely to make the architecture look independent. Add them only when a product actually needs them, with a documented ownership boundary.

## Extraction path when a product is ready

1. Create a separate application entry point and product-owned shell while preserving the current route and user experience.
2. Move product UI, domain logic, styles, tests and data adapters behind its public interfaces.
3. Replace parent navigation/footer imports with product-owned navigation and branding; optionally retain a link back to the parent site.
4. Give the product its own build, validation and deployment workflow. Keep the parent deployment independent.
5. Move or share data only after an explicit migration plan. If accounts are introduced, define identity, permissions, export, deletion and session boundaries first.
6. Configure its own domain/subdomain, canonical URLs, redirects, sitemap, analytics and operational monitoring.
7. Validate direct navigation, refresh, mobile layouts, SEO metadata, accessibility and rollback before switching traffic.

## Non-goals for this foundation change

- No route changes or visual redesign.
- No new product pages; all three registered routes already exist.
- No database, authentication, payment or API changes.
- No domain, DNS, GitHub Pages or Actions changes.
- No merge to main and no deployment.

## Completion criteria for independent deployment

A product is independently deployable only when it can be built, tested and deployed without compiling or importing the parent site's application shell; its required data/services have documented ownership; and its own deployment can be rolled back without affecting the parent or other products.
