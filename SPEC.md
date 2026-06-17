# The Swansea Jack — Build Spec & Status

Working spec tracking the phased build. The brief (`../SwanseaJack-ClaudeCode-Prompt.md`) is the
source of truth; this tracks decisions and progress.

## Phase status
- [x] **Phase 0 — Scaffold + decisions.** Next 16 + TS + Tailwind v4 + next-intl. Tokens, fonts,
      i18n routing, EN/CY messages, fixtures data model, project docs. Decisions surfaced (below).
- [x] **Phase 1 — Design system + matchday hero. 🚦 GATE.** Tokens, type, components, language
      switch, matchday hero (matchday / upcoming / none). **Gate APPROVED 2026-06-17.**
- [x] **Phase 2 — Marketing pages.** Home (hero + 3 cards + What's On teaser + Supporters block +
      shop teaser + location), About, Menus, Gallery, Partners, Contact, all 4 legal pages, and
      honest stubs for the functional pages (whats-on/book/travel/supporters/shop). Header/footer/
      sticky bar lifted into the shared locale layout. Fully bilingual; build green (SSG both locales).
- [x] **Phase 3 — Fixtures + What's On.** Events data model; a content seam (`src/data/content.ts`)
      that reads local placeholders now and live **Sanity** when env is set (safe fallback); What's
      On page + hero wired through the seam; Sanity **schema-as-code** + admin setup docs in
      `/sanity` (excluded from the Next build). Build green.
- [~] **Phase 4 — Booking + coach ticketing + Stripe. 🚦 GATE.** Matchday-aware booth booking +
      coach ticketing, both end-to-end: select → review → **simulated Stripe-hosted checkout** →
      confirmation + styled **e-ticket** (reference, QR placeholder, "emailed to…"). Private hire =
      enquiry form. GDPR-minimal: explicit consent + deletion language, no PII stored/logged.
      **Demo scope (client direction): visual flow, backends mocked — no real Stripe/DB/email; a
      clean seam keeps real Stripe/DB drop-in ready.** _Awaiting gate sign-off._
- [x] **Phase 5 — Supporters Club + commerce.** Free Supporters sign-up (GDPR consent + optional
      marketing opt-in) → styled free **member card**; built so paid Stripe tiers can be added.
      Shopify-linked **shop** (featured Golden Boy + merch grid, "Buy" → store URL at go-live).
      Both bilingual, demo/visual, mocked backends. Build green.
- [ ] Phase 6 — SEO, schema, a11y, performance, handover. 🚦 GATE.

## 🚀 Deployment (demo)
- **Live (GitHub Pages):** https://alexwilder-dev.github.io/swansea-jack/
- **Repo:** https://github.com/AlexWilder-Dev/swansea-jack
- Static export (`output: "export"`, `GH_PAGES=true` sets `basePath=/swansea-jack`). The `main`
  branch holds source; the `gh-pages` branch holds the built `out/` (Pages source = `gh-pages` `/`).
- To redeploy: `GH_PAGES=true npm run build`, then push `out/` to `gh-pages`.
- Static-host adaptations: middleware (`proxy.ts`) removed (not supported by export); `/` → `/en/`
  via `public/index.html` redirect; `public/.nojekyll`; home hero forced to the matchday demo state.
  These are demo-deploy choices — a Node/Vercel host would restore middleware + data-driven hero.

## ✅ Decisions — CONFIRMED by client (2026-06-17)
1. **Commerce = Shopify** (recommended). Small catalogue (merch + Golden Boy lager) via Buy Buttons
   / headless; Shopify owns tax/fulfilment/payments. **Build at Phase 5 only — no commerce in
   Phases 1–4.** Until then the shop links out to the existing store.
2. **Fixtures = manual entry via admin for v1**, modelled as data (`src/data/fixtures.ts`) so a
   paid feed can swap in later. No scraping.
3. **Membership = FREE registration** (profile + perks + newsletter, no payment). Architect so
   paid Stripe-subscription tiers can be added later. No auth/recurring billing in v1.
4. **Admin / CMS = Sanity** for content (events, menus, fixtures, partners, copy) + simple internal
   screens for bookings/coach/members. (Sanity MCP available in this environment.)

## ⚠️ Still needs client-supplied values (proceed on `[PLACEHOLDER]`)
- **Booth + coach pricing & rules** (§10.2/§10.3): booth inventory, matchday min-spend/deposit,
  deposit-at-booking vs pay-on-arrival, coach price per trip, refund policy. Built so real values
  drop in once confirmed.
- Menu items/prices, membership perks, sponsor logos, real fixtures, official crest asset.

## Design system (Phase 1)
- Tokens: `src/app/globals.css` `@theme`. Fonts wired in `src/app/[locale]/layout.tsx`.
- Components: `Button`, `LivePill`, `Crest` (swan glyph placeholder + opponent shield),
  `LanguageSwitch`, `SiteHeader`, `SiteFooter`, `MobileStickyBar`, `MatchdayHero`.
- Hero states via `getMatchdayState()`; demo with `/?preview=matchday|upcoming|none`.

## Known placeholders to fill before launch
- `[CREST ASSET]` official Swansea City crest (using a swan glyph placeholder).
- `[FIXTURES]` real fixtures (currently one clearly-marked placeholder fixture).
- `[CY REVIEW]` Welsh strings flagged for human review in `messages/cy.json`.
- All commerce, booth/coach pricing & inventory, membership tiers, menu items, sponsor logos.

## A11y / quality floor
WCAG 2.1 AA, responsive to 360px, keyboard + SR operable, AA contrast (watch gold-on-white &
gold-on-charcoal — body gold uses `--gold-bright` on dark), skip link, reduced-motion respected.
