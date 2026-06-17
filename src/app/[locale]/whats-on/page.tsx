import { setRequestLocale, getTranslations } from "next-intl/server";
import { useFormatter, useTranslations } from "next-intl";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";
import { LivePill } from "@/components/LivePill";
import { Container, Section } from "@/components/layout";
import { getFixtures, getEvents } from "@/data/content";
import { selectMatchdayState } from "@/data/fixtures";
import { upcomingEvents } from "@/data/events";
import type { Fixture } from "@/data/fixtures";
import type { SiteEvent } from "@/data/events";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "WhatsOn", { descKey: "lead" });
}

export default async function WhatsOnPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("WhatsOn");

  const now = new Date();
  const allFixtures = await getFixtures();
  const fixtures = allFixtures
    .filter((f) => f.opponent.length > 0 && +new Date(f.kickoff) >= +now - 3 * 3600_000)
    .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff));
  const events = upcomingEvents(await getEvents(), now);

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />

      <Section tone="light">
        <Container>
          <p className="mb-10 rounded-md border border-dashed border-terrace/20 bg-[#efefe9] p-5 text-sm text-steel">
            {t("managedNote")}
          </p>

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="display border-b border-terrace/15 pb-3 text-2xl">
                {t("fixturesTitle")}
              </h2>
              {fixtures.length === 0 ? (
                <p className="mt-5 text-steel">{t("noFixtures")}</p>
              ) : (
                <ul className="mt-5 space-y-4">
                  {fixtures.map((f) => (
                    <FixtureRow key={f.id} fixture={f} now={now} />
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="display border-b border-terrace/15 pb-3 text-2xl">
                {t("eventsTitle")}
              </h2>
              {events.length === 0 ? (
                <p className="mt-5 text-steel">{t("noEvents")}</p>
              ) : (
                <ul className="mt-5 space-y-4">
                  {events.map((e) => (
                    <EventRow key={e.id} event={e} />
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function FixtureRow({ fixture, now }: { fixture: Fixture; now: Date }) {
  const t = useTranslations("WhatsOn");
  const format = useFormatter();
  const isMatchday =
    selectMatchdayState([fixture], now).kind === "matchday";
  const opponent = `${fixture.isHome ? "Swansea City" : fixture.opponent} ${t("vs")} ${
    fixture.isHome ? fixture.opponent : "Swansea City"
  }`;

  return (
    <li className="rounded-md border border-terrace/12 bg-swans-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="tabular text-xs font-semibold uppercase tracking-wider text-gold">
          {fixture.competition}
        </span>
        <span className="rounded-full border border-terrace/20 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-steel">
          {fixture.isHome ? t("homeTag") : t("awayTag")}
        </span>
        {isMatchday && fixture.showingLive && <LivePill />}
      </div>
      <p className="display mt-2 text-xl">{opponent}</p>
      <dl className="tabular mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-steel">
        <div className="flex gap-2">
          <dt className="font-semibold text-terrace">{t("kickoffLabel")}:</dt>
          <dd>{format.dateTime(new Date(fixture.kickoff), "kickoff")}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold text-terrace">{t("doorsLabel")}:</dt>
          <dd>
            {format.dateTime(new Date(fixture.doorsOpen), {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        {fixture.boothBookingOpen && (
          <ButtonLink href="/book" size="md">
            {t("ctaBooth")}
          </ButtonLink>
        )}
        <ButtonLink href="/travel" size="md" variant="outline">
          {t("ctaCoach")}
        </ButtonLink>
      </div>
    </li>
  );
}

function EventRow({ event }: { event: SiteEvent }) {
  const t = useTranslations("WhatsOn");
  const format = useFormatter();
  return (
    <li className="rounded-md border border-terrace/12 bg-swans-white p-5 shadow-sm">
      <span className="tabular text-xs font-semibold uppercase tracking-wider text-gold">
        {event.category}
      </span>
      <p className="display mt-2 text-xl">{event.title}</p>
      <p className="tabular mt-2 text-sm text-steel">
        {format.dateTime(new Date(event.start), "kickoff")}
      </p>
      <p className="mt-2 text-sm text-steel">{event.description}</p>
      {event.ticketUrl && (
        <a
          href={event.ticketUrl}
          className="mt-3 inline-block text-sm font-semibold text-gold hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("tickets")} ↗
        </a>
      )}
    </li>
  );
}
