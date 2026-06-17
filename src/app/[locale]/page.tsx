import { setRequestLocale } from "next-intl/server";
import { MatchdayHero } from "@/components/MatchdayHero";
import {
  PrimaryCards,
  WhatsOnTeaser,
  SupportersBlock,
  ShopTeaser,
  LocationBlock,
} from "@/components/home";
import { selectMatchdayState } from "@/data/fixtures";
import { getFixtures } from "@/data/content";

export default async function HomePage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  // Demo default: show the signature matchday hero. In production this is
  // data-driven via selectMatchdayState(fixtures, new Date()) — which also
  // renders the "upcoming" and "no fixture" states (see the Phase 1 gate).
  const state = selectMatchdayState(await getFixtures(), new Date(), "matchday");

  return (
    <>
      <MatchdayHero state={state} />
      <PrimaryCards />
      <WhatsOnTeaser />
      <SupportersBlock />
      <ShopTeaser />
      <LocationBlock />
    </>
  );
}
