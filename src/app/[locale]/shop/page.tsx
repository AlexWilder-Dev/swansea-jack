import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import { products, SHOP_URL } from "@/data/shop";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Shop", { descKey: "lead" });
}

export default async function ShopPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Shop");

  const featured = products.find((p) => p.featured)!;
  const rest = products.filter((p) => !p.featured);

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />

      <Section tone="light">
        <Container>
          <p className="mb-10 rounded-md border-2 border-dashed border-gold/50 bg-gold/5 p-4 text-sm text-steel">
            {t("shopifyNote")}
          </p>

          {/* Featured — The Golden Boy */}
          <div className="grid items-center gap-8 rounded-lg bg-terrace p-6 text-swans-white sm:p-10 md:grid-cols-2">
            <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-terrace-800">
              {/* Golden Boy bottle placeholder */}
              <svg width="80" height="160" viewBox="0 0 40 80" aria-hidden>
                <path d="M15 4h10v10l4 8v52a4 4 0 01-4 4H15a4 4 0 01-4-4V22l4-8z" fill="var(--color-gold)" />
                <rect x="11" y="34" width="18" height="22" fill="var(--color-terrace)" />
              </svg>
            </div>
            <div>
              <h2 className="display text-3xl text-gold">{t("featuredTitle")}</h2>
              <p className="mt-3 text-swans-white/80">{t("featuredDesc")}</p>
              <p className="tabular mt-4 text-lg font-semibold">{t("priceValue")}</p>
              <a
                href={SHOP_URL}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-base font-semibold uppercase tracking-wide text-terrace transition-colors hover:bg-gold-bright"
              >
                {t("buyFeaturedCta")}
              </a>
            </div>
          </div>

          {/* Merch grid */}
          <h2 className="display mt-16 text-2xl sm:text-3xl">{t("productsTitle")}</h2>
          <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {rest.map((p) => (
              <li key={p.id} className="flex flex-col rounded-md border border-terrace/12 bg-swans-white p-4 shadow-sm">
                <div className="flex aspect-square items-center justify-center rounded-md bg-[#efefe9] text-steel/50">
                  <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden fill="none">
                    <path d="M3 9l3-5h12l3 5-3 2v9H6v-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="mt-3 font-semibold text-terrace">{p.name}</p>
                <p className="text-sm text-steel">{t("productDescPlaceholder")}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="tabular font-semibold text-gold">{t("priceValue")}</span>
                  <a
                    href={SHOP_URL}
                    className="rounded-sm border-2 border-terrace px-4 py-1.5 text-sm font-semibold uppercase tracking-wide text-terrace transition-colors hover:bg-terrace hover:text-swans-white"
                  >
                    {t("buyCta")}
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <a
              href={SHOP_URL}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-base font-semibold uppercase tracking-wide text-terrace transition-colors hover:bg-gold-bright"
            >
              {t("viewStoreCta")}
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
