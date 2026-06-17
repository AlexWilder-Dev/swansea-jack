import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import { SupportersSignup } from "@/components/SupportersSignup";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Supporters", { descKey: "lead" });
}

export default async function SupportersPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Supporters");
  const perks = [t("perk1"), t("perk2"), t("perk3"), t("perk4")];

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />

      <Section tone="light">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="display text-2xl sm:text-3xl">{t("perksTitle")}</h2>
            <ul className="mt-5 space-y-3">
              {perks.map((p, i) => (
                <li key={i} className="flex gap-3 text-steel">
                  <span aria-hidden className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-md border-2 border-dashed border-gold/50 bg-gold/5 p-4 text-sm text-steel">
              {t("demoNote")}
            </p>
          </div>

          <div className="rounded-md border border-terrace/12 bg-[#efefe9] p-6 sm:p-8">
            <h2 className="display text-2xl">{t("formTitle")}</h2>
            <div className="mt-6">
              <SupportersSignup />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
