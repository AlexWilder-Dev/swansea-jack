import { defineRouting } from "next-intl/routing";

// EN/CY are first-class and equal. English is the default but Welsh is never
// the "broken" layout — both locales render the full site. A locale prefix is
// always present in the URL (e.g. /en, /cy) so hreflang pairs are unambiguous.
export const routing = defineRouting({
  locales: ["en", "cy"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: {
    // Persist the visitor's language choice across visits.
    name: "SWANSEAJACK_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
  },
});

export type Locale = (typeof routing.locales)[number];
