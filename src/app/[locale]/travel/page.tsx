import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import { CoachBookingFlow, type CoachTripView } from "@/components/booking/CoachBookingFlow";
import { coachTrips, seatsLeft } from "@/data/coach";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Coach", { descKey: "lead" });
}

export default async function TravelPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Coach");

  const trips: CoachTripView[] = coachTrips.map((tr) => ({
    id: tr.id,
    type: tr.type,
    title: tr.title,
    departs: tr.departs,
    from: tr.from,
    seatsLeft: seatsLeft(tr),
    includes: tr.includes,
  }));

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />
      <Section tone="light">
        <Container>
          <CoachBookingFlow trips={trips} />
        </Container>
      </Section>
    </>
  );
}
