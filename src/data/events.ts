/**
 * Events / What's On — modelled as data, mirroring fixtures, so the same
 * Sanity-managed feed (Phase 3 admin) drives both. v1 content is manual entry
 * by staff. Every real-world value is a [PLACEHOLDER] until supplied.
 */

export type EventCategory =
  | "Live sport"
  | "Music"
  | "Quiz"
  | "Special"
  | string;

export type SiteEvent = {
  id: string;
  title: string;
  category: EventCategory;
  /** ISO 8601 start in Europe/London. */
  start: string;
  /** Optional ISO 8601 end. */
  end?: string;
  description: string;
  /** Optional external ticket link (e.g. for ticketed events). */
  ticketUrl?: string;
};

/**
 * PLACEHOLDER events — clearly-marked stand-ins so What's On can be shown.
 * Replace via the Sanity admin with confirmed events. [EVENTS — to confirm]
 */
export const events: SiteEvent[] = [
  {
    id: "placeholder-event-1",
    title: "[EVENT TITLE — TBC]",
    category: "Live sport",
    start: "2026-08-08T12:00:00+01:00",
    description: "[Event description — to confirm with the client.]",
  },
  {
    id: "placeholder-event-2",
    title: "[EVENT TITLE — TBC]",
    category: "Special",
    start: "2026-08-15T19:00:00+01:00",
    description: "[Event description — to confirm with the client.]",
  },
];

export function sortEventsByStart(list: SiteEvent[]): SiteEvent[] {
  return [...list].sort((a, b) => +new Date(a.start) - +new Date(b.start));
}

export function upcomingEvents(
  list: SiteEvent[],
  from: Date = new Date(),
): SiteEvent[] {
  return sortEventsByStart(list).filter((e) => +new Date(e.start) >= +from);
}
