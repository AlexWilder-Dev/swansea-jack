import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Container, Section } from "@/components/layout";
import type { Metadata } from "next";

type StubKey = "whatsOn" | "book" | "travel" | "supporters" | "shop";

export async function stubMetadata(
  locale: string,
  key: StubKey,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Stub" });
  return { title: t(`${key}Title`), description: t(`${key}Lead`) };
}

/**
 * Honest placeholder for a system that lands in a later phase. Keeps nav from
 * 404-ing and states plainly what's coming and what's a [PLACEHOLDER]. No
 * fabricated prices/inventory. The shop variant links out to the existing store.
 */
export async function StubPage({
  locale,
  pageKey,
}: {
  locale: string;
  pageKey: StubKey;
}) {
  setRequestLocale(locale);
  const t = await getTranslations("Stub");

  return (
    <>
      <PageHero title={t(`${pageKey}Title`)} lead={t(`${pageKey}Lead`)} />
      <Section tone="light">
        <Container>
          <p className="max-w-2xl rounded-md border border-dashed border-terrace/25 bg-[#efefe9] p-5 text-sm text-steel">
            {t(`${pageKey}Note`)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {pageKey === "shop" && (
              <ButtonLink href="/" size="lg" variant="outline">
                {/* Links out to the existing store once the URL is supplied. */}
                {t("shopCta")}
              </ButtonLink>
            )}
            <ButtonLink href="/" size="lg" variant={pageKey === "shop" ? "primary" : "outline"}>
              {t("backHome")}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
