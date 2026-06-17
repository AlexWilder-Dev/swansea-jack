import { useFormatter, useTranslations } from "next-intl";
import type { MatchdayState } from "@/data/fixtures";
import { ButtonLink } from "./Button";
import { SwanCrest, OpponentCrest } from "./Crest";
import { LivePill } from "./LivePill";

/**
 * The signature element: the next Swansea City fixture rendered like the back
 * page of a matchday programme. On a matchday it shows the crest-vs-crest,
 * kickoff, doors-open status and the two primary CTAs (booth + coach). Off a
 * matchday it gracefully becomes "Next up". With no confirmed fixture it
 * invites the visitor to What's On. Everything else on the page stays quiet
 * around this.
 */
export function MatchdayHero({ state }: { state: MatchdayState }) {
  const t = useTranslations("Hero");
  const format = useFormatter();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-terrace text-swans-white"
    >
      {/* Terrace texture: restrained gold vignette + diagonal slip, no noise. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, var(--color-gold) 0 2px, transparent 2px 16px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-gold) 40%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {state.kind === "none" ? (
          <NonFixtureHero />
        ) : (
          <FixtureHero state={state} format={format} t={t} />
        )}
      </div>
    </section>
  );
}

function FixtureHero({
  state,
  format,
  t,
}: {
  state: Extract<MatchdayState, { kind: "matchday" | "upcoming" }>;
  format: ReturnType<typeof useFormatter>;
  t: ReturnType<typeof useTranslations<"Hero">>;
}) {
  const { fixture, kind } = state;
  const isMatchday = kind === "matchday";
  const kickoff = new Date(fixture.kickoff);
  const doors = new Date(fixture.doorsOpen);
  const doorsTime = format.dateTime(doors, { hour: "2-digit", minute: "2-digit" });

  const swans = { name: "Swansea City", abbr: "SWA" };
  const home = fixture.isHome ? swans : { name: fixture.opponent, abbr: fixture.opponentAbbr };
  const away = fixture.isHome ? { name: fixture.opponent, abbr: fixture.opponentAbbr } : swans;

  return (
    <div className="reveal">
      {/* Eyebrow + live status */}
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
          {isMatchday ? t("matchday.eyebrow") : t("nonMatchday.eyebrow")}
        </p>
        {isMatchday && fixture.showingLive && <LivePill />}
      </div>

      {/* Crest vs crest — the programme back page */}
      <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">
        <TeamSide
          name={home.name}
          abbr={home.abbr}
          isSwans={fixture.isHome}
          align="right"
          tag={t("matchday.homeAbbr")}
        />
        <div className="flex flex-col items-center">
          <span className="display text-3xl text-gold sm:text-5xl">
            {t("matchday.vs")}
          </span>
        </div>
        <TeamSide
          name={away.name}
          abbr={away.abbr}
          isSwans={!fixture.isHome}
          align="left"
          tag={t("matchday.awayAbbr")}
        />
      </div>

      <h1 id="hero-heading" className="sr-only">
        {home.name} {t("matchday.vs")} {away.name} — {fixture.competition}
      </h1>

      {/* Teamsheet data row — Plex Mono tabular figures */}
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-swans-white/15 py-5 sm:grid-cols-4">
        <DataCell label={t("matchday.competitionLabel")} value={fixture.competition} />
        <DataCell
          label={t("matchday.kickoffLabel")}
          value={format.dateTime(kickoff, "kickoff")}
          mono
        />
        <DataCell label={t("matchday.doorsLabel")} value={doorsTime} mono />
        <DataCell
          label={t("matchday.venueLabel")}
          value={isMatchday ? t("matchday.statusShowing") : t("nonMatchday.liveSportLine")}
        />
      </dl>

      {/* Primary CTAs */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {isMatchday ? (
          <>
            <ButtonLink href="/book" size="lg">
              {t("matchday.ctaBooth")}
            </ButtonLink>
            <ButtonLink href="/travel" size="lg" variant="outlineLight">
              {t("matchday.ctaCoach")}
            </ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink href="/whats-on" size="lg">
              {t("nonMatchday.ctaWhatsOn")}
            </ButtonLink>
            <ButtonLink href="/book" size="lg" variant="outlineLight">
              {t("nonMatchday.ctaBook")}
            </ButtonLink>
          </>
        )}
      </div>
    </div>
  );
}

function TeamSide({
  name,
  abbr,
  isSwans,
  align,
  tag,
}: {
  name: string;
  abbr: string;
  isSwans: boolean;
  align: "left" | "right";
  tag: string;
}) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        align === "right" ? "items-end text-right" : "items-start text-left"
      }`}
    >
      <div className="h-20 w-20 text-gold sm:h-28 sm:w-28">
        {isSwans ? (
          <SwanCrest className="h-full w-full" />
        ) : (
          <OpponentCrest abbr={abbr} className="h-full w-full" />
        )}
      </div>
      <div>
        <span className="tabular block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-bright">
          {tag}
        </span>
        <span className="display block text-2xl leading-none sm:text-4xl">
          {name}
        </span>
      </div>
    </div>
  );
}

function DataCell({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-swans-white/55">
        {label}
      </dt>
      <dd
        className={`mt-1 text-base font-semibold text-swans-white sm:text-lg ${
          mono ? "tabular" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

function NonFixtureHero() {
  const t = useTranslations("Hero");
  return (
    <div className="reveal max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
        {t("nonMatchday.eyebrow")}
      </p>
      <h1
        id="hero-heading"
        className="display mt-4 text-4xl text-swans-white sm:text-6xl"
      >
        {t("nonMatchday.liveSportLine")}
      </h1>
      <p className="mt-5 max-w-prose text-base text-swans-white/75">
        {t("nonMatchday.noFixture")}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/whats-on" size="lg">
          {t("nonMatchday.ctaWhatsOn")}
        </ButtonLink>
        <ButtonLink href="/book" size="lg" variant="outlineLight">
          {t("nonMatchday.ctaBook")}
        </ButtonLink>
      </div>
    </div>
  );
}
