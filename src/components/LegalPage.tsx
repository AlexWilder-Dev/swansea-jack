import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import type { Metadata } from "next";

type LegalKey = "privacy" | "cookies" | "accessibility" | "terms";

const KEYS: Record<LegalKey, { title: string; lead: string; body: string }> = {
  privacy: { title: "privacyTitle", lead: "privacyLead", body: "privacyBody" },
  cookies: { title: "cookiesTitle", lead: "cookiesLead", body: "cookiesBody" },
  accessibility: {
    title: "accessibilityTitle",
    lead: "accessibilityLead",
    body: "accessibilityBody",
  },
  terms: { title: "termsTitle", lead: "termsLead", body: "termsBody" },
};

export async function legalMetadata(
  locale: string,
  key: LegalKey,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Legal" });
  return { title: t(KEYS[key].title), description: t(KEYS[key].lead) };
}

export async function LegalPage({
  locale,
  pageKey,
}: {
  locale: string;
  pageKey: LegalKey;
}) {
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  const k = KEYS[pageKey];

  return (
    <>
      <PageHero title={t(k.title)} lead={t(k.lead)} />
      <Section tone="light">
        <Container>
          <p className="mb-6 rounded-md border border-dashed border-terrace/25 bg-[#efefe9] p-4 text-sm text-steel">
            {t("draftNotice")}
          </p>
          <div className="max-w-prose space-y-4 text-terrace">
            <p>{t(k.body)}</p>
            <p className="text-sm text-steel">{t("lastUpdated")}</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
