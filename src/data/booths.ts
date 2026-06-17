/**
 * Booths — legend-themed, each with its own TV. Booking is matchday-aware
 * (different availability / min-spend on matchdays).
 *
 * Booth inventory, names, capacities, matchday min-spend and whether a deposit
 * is taken at booking are all [PLACEHOLDERS] pending client confirmation.
 */

export type Booth = {
  id: string;
  /** Legend-themed name — [PLACEHOLDER] until the club confirms the line-up. */
  name: string;
  seats: number;
  hasTV: boolean;
  /** Matchday minimum spend in pence — [PLACEHOLDER]. */
  matchdayMinSpendPence: number | null;
};

export const booths: Booth[] = [
  { id: "booth-1", name: "[LEGEND BOOTH 1]", seats: 6, hasTV: true, matchdayMinSpendPence: null },
  { id: "booth-2", name: "[LEGEND BOOTH 2]", seats: 8, hasTV: true, matchdayMinSpendPence: null },
  { id: "booth-3", name: "[LEGEND BOOTH 3]", seats: 4, hasTV: true, matchdayMinSpendPence: null },
  { id: "booth-4", name: "[LEGEND BOOTH 4]", seats: 10, hasTV: true, matchdayMinSpendPence: null },
];

/** Illustrative time slots — confirm real slots/availability with the client. */
export const bookingSlots = [
  "12:00",
  "14:00",
  "16:00",
  "18:00",
  "20:00",
];

export const partySizes = [2, 3, 4, 5, 6, 7, 8, 9, 10];
