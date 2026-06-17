import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { Container, Section } from "@/components/layout";
import { pageMetadata } from "@/lib/metadata";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/the_swanseajack" },
  { label: "Facebook", href: "https://facebook.com/the.swanseajack" },
  { label: "TikTok", href: "https://tiktok.com/@theswanseajack" },
  { label: "X", href: "https://x.com/the_swanseajack" },
];

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Contact", { descKey: "lead" });
}

export default async function ContactPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");
  const f = await getTranslations("Footer");
  const c = await getTranslations("Common");
  const phone = f("phone");
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    f("address"),
  )}`;

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />

      <Section tone="light">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Detail title={t("addressTitle")}>
              <address className="not-italic">{f("address")}</address>
              <a className="mt-2 inline-block text-sm font-semibold text-gold hover:underline" href={mapsHref} target="_blank" rel="noopener noreferrer">
                {c("getDirections")} ↗
              </a>
            </Detail>
            <Detail title={t("phoneTitle")}>
              <a className="tabular text-terrace hover:text-gold" href={`tel:${phone.replace(/\s/g, "")}`}>
                {phone}
              </a>
            </Detail>
            <Detail title={t("emailTitle")}>
              <a className="text-terrace hover:text-gold" href={`mailto:${f("email")}`}>
                {f("email")}
              </a>
            </Detail>
            <Detail title={t("hoursTitle")}>
              <ul className="space-y-1">
                <li>{f("hoursWeek")}</li>
                <li>{f("hoursWeekend")}</li>
                <li className="font-semibold text-terrace">{f("hoursMatchday")}</li>
              </ul>
            </Detail>
            <Detail title={t("socialTitle")}>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a className="text-terrace hover:text-gold" href={s.href} target="_blank" rel="me noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Detail>
          </div>

          <div className="flex min-h-72 items-center justify-center rounded-md border border-dashed border-terrace/20 bg-[#efefe9] p-5 text-center text-sm text-steel">
            {t("mapPlaceholder")}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="display text-2xl sm:text-3xl">{t("privateHireTitle")}</h2>
            <p className="mt-3 max-w-xl text-steel">{t("privateHireBody")}</p>
          </div>
          <ButtonLink href="/book" size="lg">
            {t("privateHireCta")}
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
        {title}
      </h2>
      <div className="mt-2 text-terrace">{children}</div>
    </div>
  );
}
