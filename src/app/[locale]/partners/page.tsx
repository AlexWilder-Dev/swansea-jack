import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Container, Section } from "@/components/layout";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Partners", { descKey: "lead" });
}

export default async function PartnersPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Partners");

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />

      <Section tone="light">
        <Container>
          <h2 className="display text-2xl sm:text-3xl">{t("logosTitle")}</h2>
          <p className="mt-4 rounded-md border border-dashed border-terrace/20 p-5 text-sm text-steel">
            {t("logosPlaceholder")}
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <li
                key={i}
                className="flex h-24 items-center justify-center rounded-md border border-terrace/10 bg-[#efefe9] text-xs font-semibold uppercase tracking-wide text-steel"
              >
                [LOGO {i + 1}]
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="charcoal">
        <Container className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="display text-2xl text-gold sm:text-3xl">{t("ctaTitle")}</h2>
            <p className="mt-3 max-w-xl text-swans-white/80">{t("ctaBody")}</p>
          </div>
          <ButtonLink href="/contact" size="lg">
            {t("cta")}
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}
