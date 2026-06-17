import { defineType, defineField } from "sanity";

/**
 * Fixture — the matchday spine. Drives the homepage hero and What's On.
 * Mirrors `src/data/fixtures.ts` (the app's typed model) so the read seam in
 * `src/data/content.ts` maps Sanity docs straight onto the UI.
 *
 * Staff enter fixtures manually (v1, no scraping). A paid feed could replace
 * this later without UI changes.
 */
export const fixture = defineType({
  name: "fixture",
  title: "Fixture",
  type: "document",
  fields: [
    defineField({
      name: "opponent",
      title: "Opponent",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "opponentAbbr",
      title: "Opponent short label / abbreviation",
      type: "string",
      description: "Shown in the crest-vs-crest block, e.g. CAR, BRI.",
      validation: (r) => r.required().max(5),
    }),
    defineField({
      name: "isHome",
      title: "Swansea are at home?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "competition",
      title: "Competition",
      type: "string",
      options: {
        list: ["EFL Championship", "FA Cup", "EFL Cup", "Friendly"],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "kickoff",
      title: "Kick-off (date & time)",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "doorsOpen",
      title: "Doors open (date & time)",
      type: "datetime",
      description: "Saturday matchdays can open from 9am.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "showingLive",
      title: "Showing live on the screens?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "boothBookingOpen",
      title: "Booth booking open for this fixture?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "coachTripId",
      title: "Linked coach trip id (optional)",
      type: "string",
    }),
  ],
  preview: {
    select: { opponent: "opponent", kickoff: "kickoff", isHome: "isHome" },
    prepare({ opponent, kickoff, isHome }) {
      const side = isHome ? "(H)" : "(A)";
      return {
        title: `${opponent} ${side}`,
        subtitle: kickoff ? new Date(kickoff).toLocaleString("en-GB") : "",
      };
    },
  },
});
