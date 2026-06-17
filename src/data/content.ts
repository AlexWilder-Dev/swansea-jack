import "server-only";
import { createClient, type SanityClient } from "@sanity/client";
import { fixtures as localFixtures, type Fixture } from "./fixtures";
import { events as localEvents, type SiteEvent } from "./events";

/**
 * Content source seam.
 *
 * The whole app reads fixtures and events through these functions, so the
 * underlying source can change without touching the UI:
 *   - v1 / no CMS configured  → typed local placeholder data (fixtures.ts/events.ts).
 *   - Sanity configured (env)  → Sanity-managed content edited by staff (Phase 3 admin).
 *   - later                    → a paid sports-data feed could back getFixtures().
 *
 * Staff editing path = Sanity (confirmed). Schemas live in `/sanity` (schema as
 * code) ready to deploy to the client's Sanity project. Set the env vars in
 * `.env.example` to switch this seam from placeholders to live Sanity content.
 */

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

let client: SanityClient | null = null;
function sanity(): SanityClient | null {
  if (!projectId) return null; // not configured → use local placeholders
  client ??= createClient({
    projectId,
    dataset,
    apiVersion: "2025-01-01",
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN,
  });
  return client;
}

export async function getFixtures(): Promise<Fixture[]> {
  const c = sanity();
  if (!c) return localFixtures;
  try {
    const rows = await c.fetch<Fixture[]>(
      `*[_type == "fixture"] | order(kickoff asc){
        "id": _id, opponent, opponentAbbr, isHome, competition,
        kickoff, showingLive, doorsOpen, coachTripId, boothBookingOpen
      }`,
    );
    return rows.length ? rows : localFixtures;
  } catch {
    // Never break the page on a CMS hiccup — fall back to placeholders.
    return localFixtures;
  }
}

export async function getEvents(): Promise<SiteEvent[]> {
  const c = sanity();
  if (!c) return localEvents;
  try {
    const rows = await c.fetch<SiteEvent[]>(
      `*[_type == "event"] | order(start asc){
        "id": _id, title, category, start, end, description, ticketUrl
      }`,
    );
    return rows.length ? rows : localEvents;
  } catch {
    return localEvents;
  }
}

/** Is the CMS wired up yet? Used to show an honest "managed by staff" note. */
export const cmsConfigured = Boolean(projectId);
