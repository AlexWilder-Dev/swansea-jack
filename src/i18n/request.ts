import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  // requestLocale comes from the [locale] segment; fall back to default.
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
    // Single source of truth for dates/times across the app (kickoffs, doors).
    timeZone: "Europe/London",
    formats: {
      dateTime: {
        kickoff: { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" },
        dateOnly: { weekday: "long", day: "numeric", month: "long" },
      },
    },
  };
});
