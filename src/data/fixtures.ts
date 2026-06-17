/**
 * Fixtures — modelled as data so a real feed (paid sports API) can replace this
 * source later without touching the UI. v1 is MANUAL ENTRY via the admin
 * (Phase 3); we never scrape club/league sites.
 *
 * Every value here that would be a real-world fact is a [PLACEHOLDER] until the
 * client supplies it. Do not invent opponents, dates, times or prices.
 */

export type Competition =
  | "EFL Championship"
  | "FA Cup"
  | "EFL Cup"
  | "Friendly"
  | string; // open string so new competitions can be entered freely

export type Fixture = {
  id: string;
  /** Opponent club name. */
  opponent: string;
  /** Short crest label / abbreviation shown in the crest-vs-crest block. */
  opponentAbbr: string;
  /** Is Swansea the home side? Drives HOME/AWAY treatment + coach type. */
  isHome: boolean;
  competition: Competition;
  /** ISO 8601 kickoff in Europe/London. */
  kickoff: string;
  /** Are we showing this fixture on the screens? Drives the LIVE pill. */
  showingLive: boolean;
  /** ISO 8601 doors-open time (matchdays can open from 9am). */
  doorsOpen: string;
  /** Linked coach trip id (home shuttle or away-day) — wired in Phase 4. */
  coachTripId?: string;
  /** Whether booth booking is open for this fixture — wired in Phase 4. */
  boothBookingOpen: boolean;
};

/**
 * PLACEHOLDER fixtures. These are clearly-marked stand-ins so the hero and
 * What's On can be demonstrated. Replace via admin entry with confirmed
 * fixtures before launch. [FIXTURES — to confirm with client]
 */
export const fixtures: Fixture[] = [
  {
    id: "placeholder-1",
    opponent: "[OPPONENT — TBC]",
    opponentAbbr: "[TBC]",
    isHome: true,
    competition: "EFL Championship",
    // Far-future placeholder so it always reads as "upcoming" in demos.
    kickoff: "2026-08-08T15:00:00+01:00",
    showingLive: true,
    doorsOpen: "2026-08-08T09:00:00+01:00",
    coachTripId: undefined,
    boothBookingOpen: true,
  },
];

export type MatchdayState =
  | { kind: "matchday"; fixture: Fixture }
  | { kind: "upcoming"; fixture: Fixture }
  | { kind: "none" };

/**
 * Decide what the hero should show. A fixture counts as "matchday" when now is
 * within the doors-open → kickoff+3h window. Otherwise it's the next upcoming
 * fixture, or nothing if none is confirmed.
 *
 * `now` and `forceState` are injectable so we can demonstrate both hero states
 * at the Phase 1 gate without waiting for a real matchday.
 */
export function selectMatchdayState(
  list: Fixture[],
  now: Date = new Date(),
  forceState?: "matchday" | "upcoming" | "none",
): MatchdayState {
  const upcoming = [...list]
    .filter((f) => f.opponent.length > 0)
    .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff));

  const fixture = upcoming[0];

  if (forceState === "none" || !fixture) return { kind: "none" };
  if (forceState === "matchday") return { kind: "matchday", fixture };
  if (forceState === "upcoming") return { kind: "upcoming", fixture };

  const doors = +new Date(fixture.doorsOpen);
  const end = +new Date(fixture.kickoff) + 3 * 60 * 60 * 1000;
  const t = +now;
  if (t >= doors && t <= end) return { kind: "matchday", fixture };
  return { kind: "upcoming", fixture };
}

/** Convenience wrapper over local placeholder fixtures (demos/tests). */
export function getMatchdayState(
  now: Date = new Date(),
  forceState?: "matchday" | "upcoming" | "none",
): MatchdayState {
  return selectMatchdayState(fixtures, now, forceState);
}
