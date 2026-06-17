import { useTranslations } from "next-intl";
import { ButtonLink } from "./Button";
import { Container, Section, SectionHeading } from "./layout";

/** The big three — booth, coach, grill — as native CTAs. */
export function PrimaryCards() {
  const t = useTranslations("Home.primaryCards");
  const cards = [
    {
      title: t("boothTitle"),
      text: t("boothText"),
      cta: t("boothCta"),
      href: "/book" as const,
      n: "01",
    },
    {
      title: t("coachTitle"),
      text: t("coachText"),
      cta: t("coachCta"),
      href: "/travel" as const,
      n: "02",
    },
    {
      title: t("menusTitle"),
      text: t("menusText"),
      cta: t("menusCta"),
      href: "/menus" as const,
      n: "03",
    },
  ];
  return (
    <Section tone="muted" labelledBy="primary-cards-h">
      <Container>
        <SectionHeading
          id="primary-cards-h"
          kicker={t("title")}
          title={t("lead")}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.n}
              className="flex flex-col rounded-md border border-terrace/10 bg-swans-white p-6 shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
            >
              <span className="tabular text-sm font-semibold text-gold">{c.n}</span>
              <h3 className="display mt-2 text-2xl">{c.title}</h3>
              <p className="mt-3 flex-1 text-steel">{c.text}</p>
              <div className="mt-6">
                <ButtonLink href={c.href} size="md">
                  {c.cta}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function WhatsOnTeaser() {
  const t = useTranslations("Home.whatsOn");
  return (
    <Section tone="charcoal" labelledBy="whatson-h">
      <Container>
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <SectionHeading
            id="whatson-h"
            tone="charcoal"
            kicker={t("kicker")}
            title={t("title")}
            lead={t("lead")}
          />
          <ButtonLink href="/whats-on" size="lg" variant="primary">
            {t("cta")}
          </ButtonLink>
        </div>
        <p className="mt-8 rounded-md border border-dashed border-swans-white/25 p-5 text-sm text-swans-white/55">
          {t("placeholder")}
        </p>
      </Container>
    </Section>
  );
}

export function SupportersBlock() {
  const t = useTranslations("Home.supporters");
  return (
    <Section tone="light" labelledBy="supporters-h">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            id="supporters-h"
            kicker={t("kicker")}
            title={t("title")}
            lead={t("lead")}
          />
          <div className="mt-7">
            <ButtonLink href="/supporters" size="lg">
              {t("cta")}
            </ButtonLink>
          </div>
        </div>
        <div className="rounded-md bg-terrace p-7 text-swans-white">
          <h3 className="display text-xl text-gold">{t("perksTitle")}</h3>
          <ul className="mt-4 space-y-3">
            {[t("perk1"), t("perk2"), t("perk3")].map((p, i) => (
              <li key={i} className="flex gap-3 text-sm text-swans-white/85">
                <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

export function ShopTeaser() {
  const t = useTranslations("Home.shop");
  return (
    <Section tone="muted" labelledBy="shop-h">
      <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <SectionHeading
          id="shop-h"
          kicker={t("kicker")}
          title={t("title")}
          lead={t("lead")}
        />
        <ButtonLink href="/shop" size="lg">
          {t("cta")}
        </ButtonLink>
      </Container>
      <Container>
        <p className="mt-8 rounded-md border border-dashed border-terrace/20 p-5 text-sm text-steel">
          {t("note")}
        </p>
      </Container>
    </Section>
  );
}

export function LocationBlock() {
  const t = useTranslations("Home.location");
  const f = useTranslations("Footer");
  return (
    <Section tone="light" labelledBy="location-h">
      <Container className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="location-h"
            kicker={t("kicker")}
            title={t("title")}
            lead={t("lead")}
          />
          <div className="mt-6">
            <h3 className="display text-lg">{t("hoursTitle")}</h3>
            <ul className="mt-3 space-y-1.5 text-steel">
              <li>{f("hoursWeek")}</li>
              <li>{f("hoursWeekend")}</li>
              <li className="font-semibold text-terrace">{f("hoursMatchday")}</li>
            </ul>
            <address className="mt-5 not-italic text-steel">
              {f("address")}
              <br />
              <a className="tabular text-terrace hover:text-gold" href={`tel:${f("phone").replace(/\s/g, "")}`}>
                {f("phone")}
              </a>
            </address>
          </div>
        </div>
        <div className="flex min-h-56 items-center justify-center rounded-md border border-dashed border-terrace/20 bg-[#efefe9] p-5 text-center text-sm text-steel">
          {t("mapPlaceholder")}
        </div>
      </Container>
    </Section>
  );
}
