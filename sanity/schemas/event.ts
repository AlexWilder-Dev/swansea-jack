import { defineType, defineField } from "sanity";

/**
 * Event — What's On entries (live sport nights, music, quizzes, specials).
 * Mirrors `src/data/events.ts`. Preserves the current site's "What's On"
 * calendar capability.
 */
export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["Live sport", "Music", "Quiz", "Special"] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "start",
      title: "Starts",
      type: "datetime",
      validation: (r) => r.required(),
    }),
    defineField({ name: "end", title: "Ends (optional)", type: "datetime" }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Image (optional)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "ticketUrl",
      title: "Ticket link (optional)",
      type: "url",
    }),
  ],
  preview: {
    select: { title: "title", start: "start", media: "image" },
    prepare({ title, start, media }) {
      return {
        title,
        subtitle: start ? new Date(start).toLocaleString("en-GB") : "",
        media,
      };
    },
  },
});
