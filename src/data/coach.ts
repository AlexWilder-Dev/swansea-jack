/**
 * Coach trips — native ticketing that replaces Eventbrite. Per-fixture trips
 * (home shuttle + away-day coaches), limited capacity, "includes a pint and a
 * bite", book + pay in advance.
 *
 * Pricing, capacity and refund policy are [PLACEHOLDERS] pending client
 * confirmation. Capacity numbers below are ILLUSTRATIVE so the demo can show a
 * "seats left" countdown.
 */

export type CoachTripType = "home-shuttle" | "away-day";

export type CoachTrip = {
  id: string;
  fixtureId?: string;
  type: CoachTripType;
  /** Trip title, e.g. "Away day: Swansea at [Opponent]". */
  title: string;
  /** ISO 8601 departure (Europe/London). */
  departs: string;
  /** Departure point. */
  from: string;
  /** Price per seat in pence — [PLACEHOLDER]. */
  pricePence: number | null;
  /** Total seats — illustrative for the demo. */
  capacity: number;
  /** Seats already booked — illustrative for the countdown. */
  seatsBooked: number;
  includes: string[];
};

export const coachTrips: CoachTrip[] = [
  {
    id: "trip-home-1",
    fixtureId: "placeholder-1",
    type: "home-shuttle",
    title: "[HOME SHUTTLE — vs OPPONENT TBC]",
    departs: "2026-08-08T13:30:00+01:00",
    from: "[PICK-UP POINT — TBC]",
    pricePence: null,
    capacity: 30,
    seatsBooked: 18,
    includes: ["includePint", "includeBite"],
  },
  {
    id: "trip-away-1",
    type: "away-day",
    title: "[AWAY DAY — vs OPPONENT TBC]",
    departs: "2026-08-15T09:00:00+01:00",
    from: "[PICK-UP POINT — TBC]",
    pricePence: null,
    capacity: 50,
    seatsBooked: 41,
    includes: ["includePint", "includeBite"],
  },
];

export function seatsLeft(trip: CoachTrip): number {
  return Math.max(0, trip.capacity - trip.seatsBooked);
}

export function getCoachTrip(id: string): CoachTrip | undefined {
  return coachTrips.find((t) => t.id === id);
}
