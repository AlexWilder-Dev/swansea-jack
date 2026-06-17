import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemas";

/**
 * Sanity Studio config for The Swansea Jack — the staff editing surface.
 * See ./README.md for how to stand this up against the client's Sanity project.
 *
 * projectId/dataset are read from env so the same config works locally and
 * when deployed (`npx sanity deploy`).
 */
export default defineConfig({
  name: "swansea-jack",
  title: "The Swansea Jack — Content",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "your-project-id",
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
