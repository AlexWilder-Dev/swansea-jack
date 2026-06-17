import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Gallery", { descKey: "lead" });
}

export default async function GalleryPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Gallery");

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />
      <Section tone="light">
        <Container>
          <p className="mb-8 rounded-md border border-dashed border-terrace/20 p-5 text-sm text-steel">
            {t("placeholder")}
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <li
                key={i}
                className="flex aspect-square items-center justify-center rounded-md bg-terrace/90 text-swans-white/40"
                role="img"
                aria-label={t("tileAlt", { n: i + 1 })}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden fill="none">
                  <path
                    d="M4 5h16v14H4zM4 16l4-4 3 3 4-5 5 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="9" cy="9" r="1.5" fill="currentColor" />
                </svg>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
