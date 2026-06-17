import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Container, Section } from "@/components/layout";
import { BoothBookingFlow } from "@/components/booking/BoothBookingFlow";
import { PrivateHireForm } from "@/components/booking/PrivateHireForm";
import { booths, bookingSlots, partySizes } from "@/data/booths";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return pageMetadata(locale, "Booking", { descKey: "lead" });
}

export default async function BookPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("Booking");
  const ph = await getTranslations("PrivateHire");

  return (
    <>
      <PageHero kicker={t("kicker")} title={t("title")} lead={t("lead")} />

      <Section tone="light">
        <Container>
          <BoothBookingFlow booths={booths} slots={bookingSlots} partySizes={partySizes} />
        </Container>
      </Section>

      <Section tone="muted" labelledBy="private-hire-h">
        <Container className="max-w-3xl">
          <h2 id="private-hire-h" className="display text-2xl sm:text-3xl">
            {ph("title")}
          </h2>
          <p className="mt-3 text-steel">{ph("lead")}</p>
          <p className="mt-2 text-sm text-steel">{ph("note")}</p>
          <div className="mt-8">
            <PrivateHireForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
