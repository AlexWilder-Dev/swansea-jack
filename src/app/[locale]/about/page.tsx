import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "About", { descKey: "lead" });
}

export default async function AboutPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("About");

  const blocks = [
    { title: t("storyTitle"), body: t("storyBody") },
    { title: t("roomTitle"), body: t("roomBody") },
    { title: t("grillTitle"), body: t("grillBody") },
  ];
  const facts = [t("factOfficial"), t("factPartnership"), t("factLocation")];

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />
      <Section tone="light">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            {blocks.map((b) => (
              <div key={b.title}>
                <h2 className="display text-2xl sm:text-3xl">{b.title}</h2>
                <p className="mt-3 max-w-prose text-steel">{b.body}</p>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-md bg-terrace p-7 text-swans-white">
            <h2 className="display text-xl text-gold">{t("factsTitle")}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {facts.map((f, i) => (
                <li key={i} className="flex gap-3 text-swans-white/85">
                  <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </Section>
    </>
  );
}
