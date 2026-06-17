import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

/**
 * Build per-page metadata from a messages namespace that has a `title` (and
 * optionally `lead`) key. Keeps titles consistent and bilingual. The locale
 * layout supplies the `%s · The Swansea Jack` template.
 */
export async function pageMetadata(
  locale: string,
  namespace: string,
  opts: { titleKey?: string; descKey?: string } = {},
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const title = t(opts.titleKey ?? "title");
  const description = opts.descKey ? t(opts.descKey) : undefined;
  return { title, description };
}
