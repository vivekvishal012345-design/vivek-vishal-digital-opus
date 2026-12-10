# The Art of Becoming — Product Direction

## Brand promise
**Become a man of substance.** A founder-led, globally minded men's development and lifestyle platform. The founder documents his own continuing practice; visitors adapt useful methods to become their own best selves. The founder is an example, not a finished ideal or a person visitors must copy.

## Product model
Three connected layers:
1. **The Man** — founder's personal journey, wardrobe, grooming, routines, reading, fitness, communication, experiences, purchases and lessons.
2. **The Method** — practical guides, checklists, wardrobe builders, learning programmes, challenges and progress tools.
3. **The Collection** — carefully curated products, books, services and experiences that help visitors implement what they learn.

## Audience and editorial tone
- Hybrid identity: The Art of Becoming is an independent editorial brand, with the founder's journey as its central example.
- Global audience, with India as an initial content and commerce market.
- Balanced tone: aspirational and refined, but practical, relatable and intellectually grounded.
- Encourage self-respect, competence, courtesy, character and substance. Do not promote manipulation, status obsession, misogyny, body shaming or rigid social hierarchies.
- Do not frame visitors as needing to become an exact copy of the founder.

## Core departments
1. The Gentleman — style, grooming and presence.
2. The Art of Conduct — manners, communication and social intelligence.
3. The Intellectual — books, history, philosophy and culture.
4. The Disciplined Life — strength, health, energy and habits.
5. The Inner Craft — character, judgement and self-command.
6. The Systems Studio — learning, productivity and personal systems.
7. The Worldly Life — culture, travel, objects and appreciation.

Each department should combine the founder's example with a visitor implementation path.

## Wardrobe collections
- Offer named wardrobe frameworks such as Wardrobe 1, Wardrobe 2 and Wardrobe 3, each with a distinct use case/style philosophy.
- Visitors can select one wardrobe, combine items from multiple wardrobes, or build their own. Never require a complete purchase.
- Show item purpose, fit/quality considerations, versatility, price context, alternatives and what the founder personally owns versus what is merely recommended.
- Add trusted seller/distributor purchase links only after checking seller reputation, current availability, product match, shipping/returns and terms.
- Affiliate links may generate commission paid by the seller/network, normally without an extra fee to the buyer. Never promise an always-lowest price or unchanged price. Clearly disclose commercial links, preserve the ability to buy elsewhere, and never make purchase a condition of using the site's free guides/tools.
- Editorial recommendations must remain useful even if a visitor does not click or purchase.

## Archetypes and appearance guidance
- Build a reflective style/personality preference assessment, not a clinical or psychometric diagnosis.
- Consider style preferences, lifestyle/context, budget, comfort, fit priorities, grooming preferences and desired presentation.
- Guidance can cover fit, proportion, colour, hairstyle, eyewear, grooming and clothing adaptations.
- Treat archetypes as flexible lenses, not fixed identities. Do not rank attractiveness, body types or human worth.

## Founder content engine
- Short-form personal videos for discovery.
- Long-form YouTube journey/documentary videos for depth and trust.
- Website articles, checklists and collections as durable reference material.
- Pinterest-friendly visual guides and useful landing pages.
- One core topic should be repurposed across video, article, pin, interactive tool and curated collection.

## Member experience (future)
- Private-by-default member account, optional public profile only with explicit opt-in.
- My Becoming dashboard, goals, routines, wardrobe inventory, learning records, milestones and private reflections.
- Users can save selected wardrobe items and track owned/needed items.
- Keep personal journals and private progress data out of advertising targeting and affiliate analytics.
- Require account export, deletion, clear consent and database-level row security before launch.
- Static GitHub Pages cannot securely host authentication/database logic by itself. Preserve GitHub as source of truth; evaluate Supabase or equivalent backend separately. Do not expose service-role secrets in browser code.

## Commercial principles
- Free foundational guides and trackers remain useful without a purchase.
- Potential revenue: disclosed affiliate commissions, carefully labelled sponsorships, paid guided programmes and later optional premium features.
- Never disguise sponsored placement as independent editorial judgement.
- Do not sell private member data or use private reflections as advertising inventory.

## Current implementation status
- The public Art of Becoming page has a browser-local practice tracker.
- Initial wardrobe framework selector and item ownership checklist are being introduced as a prototype; local browser storage is not a member database.
- Archetype section is a clearly labelled preview, not a functioning assessment.
- Product links are intentionally absent until actual products and sellers can be researched and verified.
- Authentication, server database, member accounts, payments and public community features are not implemented.


## Interactive wardrobe cabinet
The wardrobe is a visual, cabinet-like experience rather than a points game.
- Visualise a full cabinet with a large clothing rail, lower shoe storage, side accessory compartments and a separate bag/carry compartment.
- Animate garments subtly on hangers; respect reduced-motion preferences.
- Families begin with Black Leather, Brown Leather, Tan & Light Leather, Nylon & Technical, School & Student, and Sports & Active.
- Within each family, organise items into meaningful compartments such as shirts/tops, trousers, coats/jackets, shoes, accessories, bags/carry and activity-specific essentials.
- Each item has a simple owned/added marker. Marking an item increases a transparent "pieces in your wardrobe" count and fills the progress indicator. No points, coins, streaks, badges, artificial rewards or purchase pressure.
- Visitors can switch between families and categories; the same item can be independently selected in each family. In a future signed-in version, these selections belong to the member's account and synchronise across devices.
- The cabinet illustration is a visual preview of the selected wardrobe family; the item inventory remains the source of truth.
- The first black collection should demonstrate black leather shoes + black leather belt + an appropriate work bag, while teaching when a briefcase, messenger/side bag or backpack is practical.
- Brown and tan collections should teach tonal coordination rather than insist on identical leather dye shades.
- Nylon/technical, school/student and sports collections must be treated as purpose-built categories, not forced into formal leather rules.


## Wardrobe collections, product discovery and style intelligence

### Core experience
The wardrobe is not the only entry point. The product has three connected destinations:
1. **My Wardrobes** — user-created wardrobes and their category inventories.
2. **Explore & Discover** — independent discovery of editorial guides, product categories and curated affiliate catalogue items, without requiring a wardrobe first.
3. **My Collection** — a consolidated library of owned items, saved products, recommendations and optional wardrobe gaps.

### Category collection panel
- Clicking a cabinet compartment/category (for example Bags & Carry) opens an in-page modal/drawer panel for that category and the currently selected wardrobe.
- The panel shows items the member already owns, saved items and relevant recommendations, with clear status labels.
- Owned items can be added manually even when they were purchased elsewhere; no affiliate click or purchase is required.
- The panel includes **Add new to collection**, which opens the relevant curated catalogue, filtered to the selected wardrobe/category and compatible style/use context.
- Members can record an item they own, save an item for later, or follow an external merchant link. Ownership is never inferred from an affiliate click.
- A category can contain multiple items of the same type (for example, several bags); it is an inventory, not a one-item-per-slot checklist.
- Each item may include user-defined nickname, product/brand, colour, material, use, purchase/owned status, purchase date (optional), notes and image (optional). Keep private notes private.

### Multi-wardrobe model
- Support at least 25 user-created wardrobes in the initial product design, with no hard-coded ceiling in the data model.
- Starter templates may include professional/formal, smart casual, everyday casual, travel, sports/gym, school/student and occasion wardrobes. These are optional starting points, not restrictive preset identities.
- Members can create, name, edit, duplicate, archive and delete wardrobes; combine selected items across wardrobes; and create fully custom wardrobes.
- A single owned item can be associated with multiple wardrobes through a many-to-many relationship. Do not duplicate the underlying item record when it is reused.
- Each wardrobe has its own context, purpose, preferred palette, formality, climate/use case and optional budget guidance.
- Category panels must retain context about which wardrobe the member opened them from.

### Explore without opening a wardrobe
- Main Explore pages expose categories and curated product discovery directly.
- From a category/product detail, provide two distinct paths: **Explore products** (independent browsing) and **Explore with my wardrobe** (contextual compatibility and collection building).
- If the visitor chooses wardrobe-aware exploration, let them select one of their wardrobes or create a new one. Never force account creation or wardrobe setup just to read editorial content.
- Visitors may browse public catalogue content while signed out. Saving personal collections requires local persistence initially and a secure account in the future.

### Curated affiliate catalogue
- Catalogue items are curated and tagged by category, subcategory, use, formality, style, material, colour, price band, seller, availability/market, product URL, image rights/source and editorial rationale.
- Example bag taxonomy: formal/professional, smart casual, everyday casual, backpacks, messenger/side bags, travel/duffel, school/student, sports/gym, occasion/premium and minimal/compact.
- A curator may assign any number of products to a category; a suggested ten-per-category allocation is an editorial planning target, not a hard-coded limit or promise of availability.
- Search and filters should narrow the catalogue by category, intended use, budget, material, colour, size/capacity, seller and availability.
- Affiliate links are optional outbound links. Disclose commissions, distinguish editorial recommendations from sponsored placements, verify seller/product/availability/terms, and do not imply that clicking or purchasing automatically adds an item to the member's owned inventory.
- Support alternative merchants and non-affiliate options where practical. Catalogue quality and suitability take priority over commission rate.

### Collection overview
- Provide distinct states: **Owned**, **Saved**, **Recommended** and **Optional gap**.
- Owned means the member explicitly records possession; Saved means they are considering it; Recommended is a contextual editorial suggestion; Optional gap identifies a category the member may want to consider, never a required purchase.
- Show what they already have alongside possible additions, with rationale explaining versatility, compatibility, duplication and likely use.
- Recommendations may explicitly say that no purchase is needed and that an existing item already fulfils the role.
- Allow a product to be added to one or several wardrobes without duplicating the catalogue product record.

### Style compatibility and automatic recommendations
- Build a transparent recommendation engine from explicit member preferences and wardrobe context, not opaque personality labels.
- Inputs may include selected style direction, use case, dress code/formality, colour preferences, climate, fit/comfort priorities, material preferences, budget, owned items and the member's own feedback.
- Recommend compatible combinations and explain why they work (for example, formality, colour family, material, silhouette, function and versatility).
- Apply the site's philosophy: substance before appearance, evidence before certainty, consistency before intensity, respect and practicality. Avoid status pressure, body shaming, rigid gender stereotypes, arbitrary attractiveness scoring or pushing unnecessary purchases.
- Recommendations should have confidence/fit explanations, allow the member to dismiss or correct them, and learn from explicit feedback. Do not infer sensitive attributes.
- Keep style guidance advisory and adaptable; present alternatives rather than a single compulsory look.

### Data and implementation boundaries
- The current static prototype may demonstrate interactions using browser-local storage, but local data is device/browser-specific and is not a secure account system or cross-device sync.
- Design the future backend around users, wardrobes, inventory items, wardrobe-item associations, catalogue products, category taxonomy, saved products, recommendation feedback and affiliate link metadata.
- Use secure authentication and database row-level security for personal inventory. Keep private member data separate from public catalogue data and affiliate analytics.
- Do not expose service-role keys in client code. Before accounts launch, provide clear consent, export and deletion controls and privacy-by-default behaviour.
- The current PR is a front-end/product prototype only; real affiliate catalogue ingestion, merchant verification, secure member accounts, cross-device sync and production recommendation services remain future implementation work.


## Wardrobe AI — visual identity, modal behaviour and performance

### Visual direction
- The wardrobe experience should evoke the tactile, focused feeling of 2005–2010-era Flash dress-up, room-organisation and inventory games, reinterpreted as a refined, modern professional product.
- Preserve the cabinet metaphor: visible rails, shelves, drawers, compartments, item thumbnails and a clear sense of selecting objects from a personal collection.
- Keep the aesthetic restrained and mature: considered materials, subtle depth, warm cabinet interior, understated typography and crisp item illustrations. Nostalgia is in the interaction model and composition, not childish colours, loud effects or novelty UI.
- Animation must be minimal, professional and almost unnoticeable: short opacity transitions, slight drawer/panel movement and subtle hover/focus feedback. No bouncing, spinning, parallax, constant motion, excessive transitions or sound effects. Respect reduced-motion preferences.

### Single-window interaction model
- There is exactly one active modal/pop-up at a time across desktop and mobile.
- Opening a new category, product detail, collection or wardrobe action replaces/closes the current modal. Never stack modal windows or show multiple floating pop-ups.
- When a modal opens, dim and softly blur the rest of the page/wardrobe behind it. Keep the underlying context recognisable.
- Modal surfaces should visually belong to the wardrobe: cabinet-inspired frame, material texture used sparingly, restrained border/shadow, clear hierarchy and readable content.
- Desktop: a centred, appropriately sized dialog with internal scrolling when necessary.
- Mobile: a near-full-screen sheet/dialog with safe-area spacing, clear close affordance and internal scrolling. Keep the same one-modal-at-a-time rule.
- Support close button, Escape key on desktop and backdrop dismissal where safe. Avoid accidental dismissal when a user has unsaved edits; confirm or preserve draft state where appropriate.
- Manage focus correctly: move focus into the dialog, keep keyboard focus inside while open, return focus to the invoking control on close, and provide accessible labels and roles.

### Performance and efficiency
- The interface must remain responsive with many wardrobes and a large catalogue. The user's mention of 50 tabs means the design should tolerate 50 wardrobe/category contexts being available without rendering 50 full interactive views simultaneously.
- Render only the active wardrobe and active modal contents. Keep inactive wardrobes as lightweight data, not mounted DOM trees or running animation components.
- Use lazy loading for images and catalogue sections; virtualise long product/item lists where needed; paginate or incrementally load large catalogues.
- Avoid polling, continuous animation loops, expensive blur/filter layers over large areas, unnecessary global state updates and repeated full-catalogue scans on every interaction.
- Use CSS transitions and transform/opacity for small UI effects; keep motion off the main thread where possible. Respect reduced-motion settings.
- Keep data access and filtering indexed/efficient; memoise derived results only where profiling shows value. Avoid premature complexity.
- Measure on mid-range mobile devices as well as desktop. Set performance budgets and test opening/switching/closing wardrobes, searching, filtering and scrolling large collections.
- The intended experience is instant-feeling and stable, not a benchmark promise: verify with profiling and real-device testing before claiming it can handle a particular scale.


## Current front-end prototype status (10 Dec 2026)
- The cabinet prototype now supports six starter wardrobe templates and up to 25 total wardrobes in the current browser-local experience. Visitors can create a custom-named wardrobe from a starter structure and delete custom wardrobes.
- Category compartments open one wardrobe-styled modal at a time. The background is dimmed and blurred; dialogs support close button, backdrop dismissal, Escape, focus containment/return and mobile near-full-screen layout.
- Category modals separate explicitly owned items from saved ideas. Visitors can switch to the category catalogue/idea view without stacking a second modal.
- Explore has an independent category entry point, with an optional path to continue using a selected wardrobe.
- My Collection provides an overview of owned and saved items across the wardrobes.
- These selections and custom wardrobes are saved in localStorage on the current browser/device. They do not sync across devices, are not an account, and can be lost if browser storage is cleared.
- Catalogue panels currently contain starter category ideas only. There are no verified products, live search results, affiliate URLs, seller integrations, product availability feeds or affiliate tracking yet.
- The recommendation engine is specified but not yet implemented as a live product-matching service. Current prototype does not claim to algorithmically rank products or guarantee wardrobe compatibility.
- Current experience is a front-end prototype under PR #20. It has not been merged or deployed to production. Backend accounts, cross-device sync, catalogue administration, merchant verification and production performance profiling remain future work.


## Personal wardrobe inventory extension (10 Dec 2026)
- Visitors can add their own named items to a wardrobe/category, in addition to the starter category ideas. This supports items purchased elsewhere and items not represented in a preset list.
- Custom entries can be marked owned or saved, appear in the consolidated My Collection overview, and can be deleted from the category panel.
- Wardrobe progress totals include custom entries as well as starter items. Custom wardrobe deletion also removes its local inventory entries and related owned/saved states.
- The prototype currently limits custom item entries to 500 per browser profile to protect the local-storage experience. This is a prototype guardrail, not the future database schema limit.
- All such information remains in browser localStorage. It is not synced, backed up to an account, or stored on the server.


## Pre-launch catalogue setup (10 Dec 2026)
- The founder will supply editorial explanations and product-selection rationale later. Do not invent or publish product explanations, reviews, buying advice or recommendation copy before the founder provides it.
- The catalogue is intentionally empty before launch. Category entry points remain clickable and open their relevant category catalogue/search view; the current view displays zero products.
- Search/filter controls may be present as a testable shell but must not imply live search or return invented results while the catalogue is empty.
- All product/merchant destinations remain dummy placeholders until the founder supplies an affiliate programme and approves the link strategy. Do not send visitors to ordinary non-commission merchant pages.
- Do not add untracked external shopping links, fabricated affiliate URLs, product prices, seller availability or claims of commission tracking.
- When affiliate setup begins, first inspect the programme's official rules and available link-generation methods. Some programmes support account-level tracking IDs and deep-link generation from merchant URLs/product IDs; others require dashboard-generated links, approved APIs or individually created product links. Confirm before automating.
- The founder may provide a programme name, approved tracking identifier, documentation and (if needed) API access through an appropriate secure secrets mechanism. Never request or store account passwords in source code or browser-visible settings.
- The current prototype is for founder testing before public marketing. It should be navigable and deployable with an empty catalogue, clear non-live states and no live affiliate claims.
