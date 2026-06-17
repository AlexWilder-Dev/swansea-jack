# The Swansea Jack — Sanity Studio (staff content admin)

This folder is the **staff editing path** (the confirmed CMS = Sanity). The site
reads content through `src/data/content.ts`, which uses these schemas. Until a
Sanity project is connected, the site falls back to the typed placeholder data
in `src/data/fixtures.ts` and `src/data/events.ts` — nothing breaks.

> This folder is intentionally **excluded from the Next.js build** (`tsconfig.json`
> → `exclude: ["sanity"]`) so the heavy Studio toolchain isn't required to build
> or deploy the website. The Studio is a separate app the staff use to edit content.

## What staff can edit (Phase 3)
- **Fixtures** (`schemas/fixture.ts`) — drives the homepage hero + What's On.
- **Events** (`schemas/event.ts`) — the What's On calendar.

Phase 5/6 will add `menuItem` / `menuSection`, `partner`, and editable copy.

## One-time setup (by the client / agency)
1. Create a Sanity project at https://sanity.io/manage (free tier is fine) and
   note the **Project ID** and dataset (`production`).
2. Scaffold a Studio and point it at these schemas, **or** run a Studio from this
   folder:
   ```bash
   # from the repo root
   npm create sanity@latest -- --project <PROJECT_ID> --dataset production \
     --template clean --typescript --output-path sanity-studio
   # then copy ./sanity/schemas into the new studio's schema folder,
   # or set the studio to import { schemaTypes } from this folder.
   ```
3. Set Studio env (`sanity/.env` or the studio's env):
   ```
   SANITY_STUDIO_PROJECT_ID=<PROJECT_ID>
   SANITY_STUDIO_DATASET=production
   ```
4. `npx sanity deploy` to host the Studio at `<name>.sanity.studio` for staff.

## Connect the website to Sanity
Set these in the site's environment (see `.env.example`):
```
NEXT_PUBLIC_SANITY_PROJECT_ID=<PROJECT_ID>
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=<read token, only if the dataset is private>
```
With those set, `src/data/content.ts` reads live content (with a safe fallback to
placeholders on any error). No code change needed to flip from placeholders to live.

## GROQ the site uses
- Fixtures: `*[_type == "fixture"] | order(kickoff asc){ ... }`
- Events: `*[_type == "event"] | order(start asc){ ... }`
(Field names in the schemas match the app's `Fixture` / `SiteEvent` types exactly.)
