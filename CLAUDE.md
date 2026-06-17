# The Swansea Jack — Project Memory

@AGENTS.md

## What this is
Full rebuild of the website for the official sports bar of Swansea City AFC ("the Jack Army").
NOT a brochure: a matchday hub with native booth booking, coach ticketing, supporters
membership, a shop, events, and full EN/CY bilingual. Treat it as a small web app.

The single source of truth is `../SwanseaJack-ClaudeCode-Prompt.md` (the brief). Read it.

## Non-negotiables (guardrails)
- **Brand:** Swansea WHITE / BLACK / GOLD only. NO Cardiff blue, NO dominant red. The amber
  `--live` pulse is the ONLY sanctioned warm accent, and only as a functional "showing live" pill.
- **Bilingual EN/CY, first-class.** Language switch from the start, persisted. Mark unsure Welsh
  `[CY REVIEW]`; never ship machine-translated Welsh as final.
- **Payments:** Stripe-hosted checkout only, no card data in our code. TEST keys in dev only;
  live keys at go-live, by the client, never committed.
- **Data/GDPR:** minimal PII for members/bookings; clear consent; deletion path; never log PII.
- **Fixtures:** manual entry for v1, modelled as data (`src/data/fixtures.ts`). Never scrape.
- **Commerce / membership(free vs paid) / fixtures source / admin = decisions to confirm before
  building.** Do not silently rebuild the shop.
- **No fabricated content:** `[BRACKETED PLACEHOLDERS]` for prices, fixtures, tiers, sponsors,
  menu items, booth inventory. Never invent them.
- **No secrets in the repo** — `.env.example` only. Ask before adding deps beyond the brief stack.

## Design
Matchday-programme energy. Display: **Anton**. Body: **Hanken Grotesk**. Figures: **IBM Plex Mono**
(tabular nums for kickoffs/prices/scores). Tokens in `src/app/globals.css` (`@theme`):
white `#F7F7F4` / terrace `#15130F` / gold `#C8A24B` / amber LIVE `#E2A21B` / steel `#5A5E63`.
Signature = the live matchday hero (`src/components/MatchdayHero.tsx`), three states:
matchday / upcoming / none. Mind gold-on-white & gold-on-charcoal contrast (use `--gold-bright`
on dark). One page-load reveal + a subtle LIVE pulse; all motion off under reduced-motion.

## Stack
Next.js 16 (App Router, **Turbopack default**) + TS + Tailwind **v4** (CSS-first `@theme`),
`next-intl` (locale segment `[locale]`, `proxy.ts` not `middleware.ts`), Stripe (Phase 4),
Postgres/Supabase (Phase 3+), light CMS Sanity/Payload (TBC), email via Resend/Postmark.

### Next.js 16 gotchas (see AGENTS.md / node_modules/next/dist/docs)
- `params` and `searchParams` are **async** — always `await` them.
- `middleware` → **`proxy.ts`** (nodejs runtime, no edge). next-intl handler lives there.
- `next lint` removed; run `eslint` directly.

## Project layout
- `src/app/[locale]/` — locale-segmented routes; `layout.tsx` is the root layout (html/body/fonts).
- `src/i18n/` — `routing.ts`, `navigation.ts` (locale-aware Link/router), `request.ts`.
- `messages/{en,cy}.json` — all UI strings, namespaced. Keep EN/CY in parity.
- `src/components/` — design-system + page components. `src/data/` — typed data models.

Always import `Link`, `useRouter`, `usePathname`, `redirect` from `@/i18n/navigation` (not next/*)
so the locale prefix is preserved.

## Workflow
Phased build, STOP at every GATE: Phase 1 (design+hero+Welsh), Phase 4 (booking+coach+Stripe test
flows), Phase 6 (SEO/a11y/perf + handover). Screenshot at each gate. See `SPEC.md` for phase status
and the open decisions.
