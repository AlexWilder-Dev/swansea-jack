import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Container, Section } from "@/components/layout";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Menus", { descKey: "lead" });
}

export default async function MenusPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Menus");

  const sections = [
    { id: "grill", title: t("sectionGrill") },
    { id: "curries", title: t("sectionCurries") },
    { id: "street", title: t("sectionStreet") },
    { id: "sides", title: t("sectionSides") },
  ];

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")}>
        <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wide">
          <span className="rounded-full border border-swans-white/40 px-3 py-1">
            {t("eatIn")}
          </span>
          <span className="rounded-full border border-swans-white/40 px-3 py-1">
            {t("takeaway")}
          </span>
        </div>
      </PageHero>

      <Section tone="light">
        <Container>
          <p className="mb-8 rounded-md border border-dashed border-terrace/20 bg-[#efefe9] p-5 text-sm text-steel">
            <strong className="font-semibold text-terrace">{t("noticeTitle")}:</strong>{" "}
            {t("noticeBody")}
          </p>

          {/* Jump-to category nav */}
          <nav aria-label={t("jumpTo")} className="mb-12 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
              {t("jumpTo")}:
            </span>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-terrace/20 px-3 py-1 text-sm font-semibold text-terrace transition-colors hover:border-gold hover:text-gold"
              >
                {s.title}
              </a>
            ))}
          </nav>

          <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="display border-b-2 border-gold pb-3 text-2xl">
                  {section.title}
                </h2>
                <ul className="mt-5 space-y-6">
                  {[0, 1, 2].map((i) => (
                    <li key={i} className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-semibold text-terrace">
                          {t("itemNamePlaceholder")}
                        </p>
                        <p className="text-sm text-steel">{t("itemDescPlaceholder")}</p>
                        <p className="tabular mt-1.5 text-[0.7rem] uppercase tracking-wider text-steel/70">
                          {t("tagsPlaceholder")}
                        </p>
                      </div>
                      <span className="tabular shrink-0 font-semibold text-gold">
                        {t("pricePlaceholder")}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Good to know */}
          <div className="mt-14 rounded-md bg-terrace p-6 text-swans-white sm:p-8">
            <h2 className="display text-xl text-gold">{t("legendTitle")}</h2>
            <p className="mt-3 max-w-2xl text-sm text-swans-white/80">{t("legendBody")}</p>
            <p className="mt-2 text-sm text-swans-white/60">{t("allergenNote")}</p>
          </div>

          <div className="mt-8">
            <ButtonLink href="/contact" size="lg">
              {t("orderCta")}
            </ButtonLink>
            <p className="mt-3 text-xs text-steel">{t("orderNote")}</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
