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
