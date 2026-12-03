# ARROW FITNESS — Implementation & Design Plan

## Product approach

Build a mobile-first, responsive gym website and management application on the initialized React / Express / tRPC / Drizzle project. Use the already provisioned managed MySQL database for gym records and role-based API operations, with public marketing and catalogue pages accessible without signing in. Provide English and Tamil content toggling, sample data clearly identified as editable demo content, and reachable routes for all public and portal/dashboard areas.

The UI will be a complete, usable demonstration with forms, search, filters, tabs, cart interactions, and record-management states. Sensitive/live workflows must not be presented as connected when credentials or provider accounts are absent: phone OTP, payment gateway, WhatsApp Business, SMS, email, QR scanning, and Google Maps API-dependent behavior will be represented as integration-ready flows, with WhatsApp click-to-chat and a standard Google Maps embed as non-credentialed fallbacks. Demo access and sample records will be explicitly labeled; no insecure demo login will be treated as production authentication. The site can become production-ready once owner-provided provider settings, user provisioning and operational policy are configured.

## Project structure

- `client/src/App.tsx` — route table and application shell.
- `client/src/pages/` — public pages (home, about, trainers, membership, store, product, cart/checkout, gallery, contact), member portal, coach workspace, admin dashboard, and sign-in/integration states.
- `client/src/components/` — navigation, footer, bilingual toggle, shared cards, tables, forms, dashboard shell, and responsive controls.
- `client/src/data/` — editable bilingual seed content for trainers, plans, products, testimonials, gallery, and demo dashboard summaries.
- `client/src/index.css` — visual system, responsive layouts, focus states, and motion behavior.
- `drizzle/schema.ts`, `drizzle/` — additive database entities/migrations for members, trainers, membership plans, payments, attendance, products, orders, enquiries, workout/diet plans, and communication log records as appropriate.
- `server/db.ts`, `server/routers.ts` and focused server modules — validated data queries/mutations and role-protected business operations; preserve the starter’s MySQL pool behavior and authentication infrastructure.
- `public/` — route manifest, favicon/brand mark, and website hero imagery.

## Design

**Style options (tail-probability concepts):** Industrial strength-club editorial (0.07); tropical training-club warmth (0.04); precision sports-lab minimalism (0.06). Chosen: **Industrial strength-club editorial**.

- **Design Movement:** Contemporary independent strength-club editorial, borrowing from training posters, stamped equipment labels, and high-contrast sports photography.
- **Core Principles:** Confident contrast; purposeful asymmetry; easy-to-scan operational UI; accessible mobile controls.
- **Color Philosophy:** Deep graphite and warm off-white establish focus and legibility. A vivid, ownable signal-orange carries action, movement, and the arrow mark. Green and amber appear only for status and progress.
- **Layout Paradigm:** Offset editorial hero and section bands with angular dividers, then compact dashboard rails and dense-but-readable management tables.
- **Signature Elements:** A forward-slash/arrow brand glyph; diagonal orange cut-lines; oversized condensed section numerals.
- **Interaction Philosophy:** Clear, immediate feedback; primary actions remain obvious; filters and language changes preserve context; forms explain missing external integrations.
- **Animation:** Restrained 160–240 ms transitions for menus, cards, and status changes; subtle reveal on scroll; respect reduced-motion preferences; avoid looping decoration.
- **Typography System:** Barlow Condensed for athletic display headings paired with Inter for navigation, body copy, and data tables; strong all-caps section labels and tabular numerals for metrics.
- **Brand Essence:** Local coaching and serious training for Vallam members, with a clearer path from first visit to consistent progress. Personality: focused, welcoming, resilient.
- **Brand Voice:** Direct, encouraging, locally grounded. Examples: “Make strength your direction.” “Show up. Put in the work. Move forward.”
- **Wordmark & Logo:** Compact custom SVG arrow/AF monogram with a forward-cut terminal, paired with a bold ARROW FITNESS wordmark.
- **Signature Brand Color:** Arrow Orange.

## Implementation decisions

- Keep the existing template stack and its authentication/session code where it can support validated role checks; do not replace provider auth with a pretend password or OTP system.
- Model gym concepts in the relational schema and expose only authorized operations through protected procedures. Assign distinct admin, coach, and member capabilities at the application layer.
- Support editable pricing, catalogue, profile, plan, attendance, payments, stock/order states, enquiries, and progress data. Show sample records with demo labels until the owner imports real records.
- Public plan and product purchase actions lead through explicit demo checkout states; do not capture payment details or claim a charge completed without a configured gateway.
- Phone-number OTP, WhatsApp Business API, SMS/email, automated reminder schedules, real payment notifications, and QR attendance need external services/credentials and will be marked as not connected in this first delivery. Include safe, visible configuration guidance/fallback actions.
- Use valid English-first metadata, semantic page headings, responsive navigation, keyboard focus styles, form labels, and a static route manifest for all actual page routes.

## User-requested scope represented in the application

Public site: Home with hero, join CTA, highlights, transformation gallery and testimonials; About with story, facilities and timings; trainers with specialization, experience, certifications and booking CTA; monthly/quarterly/half-yearly/yearly plans with editable prices, personal-training add-on and offer; store categories, search, product details, cart and demo checkout; gallery with photos/video placeholders; contact with Vallam address, map embed, phone/WhatsApp fallbacks, and enquiry form.

Member area: phone-login entry and integration status, profile, plan/expiry/days-left, payments and receipt affordance, attendance, trainer, workout/diet plans, and renewal flow.

Owner/admin: searchable/filterable members; trainer/member assignments and schedules; plans and fees; cash/UPI/online payment records, dues and income summaries; products/stock/orders/status; manual attendance and QR integration affordance; enquiry/lead pipeline; revenue/new member/expiry/top-product reports; announcement/message composer and notification integration status.

Coach area: assigned-member view, workout and diet plans, progress tracking, and assignment/renewal notification status.

## Material constraints

External service accounts, credentials, business phone/email/social URLs, actual gym photographs/prices/offer terms, and a map API key were not supplied. The first version therefore uses clearly editable placeholders and a click-to-chat / Google Maps link fallback. Payment/OTP or message transmission, actual scheduled delivery, and production-ready business data cannot be asserted until those integrations and security settings are supplied. The managed database is shared by development and publication; schema changes and any data writes persist across both.
