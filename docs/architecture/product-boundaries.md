# Product boundary architecture

Status: foundation in progress
Decision: keep one public parent website for now, but treat each substantial product as an independently owned application that can be extracted later.

## Current truth

The repository currently contains one TanStack Start application, one global stylesheet, one shared navigation/footer shell, one Vite prerender configuration, and one GitHub Pages deployment to vivekvishal.com. A route is not the same thing as an independently deployable application.

- **Markets Desk** has a meaningful route hierarchy, local navigation, report schemas/content and market-specific components. It still renders inside SiteChrome and shares the parent build/deployment.
- **F&O Lab** has a dedicated route and most simulator UI/state in src/routes/fno-lab.tsx, plus a distinct CSS world. It still imports SiteChrome and shares global styles, navigation, build and deployment.
- **The Art of Becoming** is a planned product, not an implemented section. The existing /principles page is not a substitute for it.

The src/products/registry.ts file is the first explicit ownership catalogue. It records each product's route boundary, visual world, lifecycle, current shell and source ownership. It deliberately marks all products as not extraction-ready.

## Product boundaries

| Product | Route boundary | Current source ownership | Current shell |
|---|---|---|---|
| Markets Desk | /markets | src/routes/markets*, src/components/markets, src/lib/markets, content/markets | Shared SiteChrome |
| F&O Lab | /fno-lab | src/routes/fno-lab.tsx, F&O-specific styles/artwork | Shared SiteChrome |
| The Art of Becoming | /becoming (planned) | src/products/art-of-becoming (not created) | Product-owned shell target |

## Rules for new work

1. Put product-specific UI, domain logic, schemas, tests and data adapters under that product's source boundary. Avoid adding product logic to the homepage or generic portfolio components.
2. Shared components must remain genuinely generic. A product must not depend on another product's internal components or private data structures.
3. Keep route entry points thin. They should compose product-owned screens and adapters rather than become the permanent home of all business logic.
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
- No new /becoming page; it remains planned.
- No database, authentication, payment or API changes.
- No domain, DNS, GitHub Pages or Actions changes.
- No deployment or merge to main.

## Completion criteria for the future architecture phase

A product is only considered independently deployable when it can be built, tested and deployed without compiling or importing the parent site's application shell; its required data/services have documented ownership; and its own deployment can be rolled back without affecting the parent or other products.
