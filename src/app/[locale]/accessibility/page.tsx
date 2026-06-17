import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return legalMetadata(locale, "accessibility");
}

export default async function Page(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  return <LegalPage locale={locale} pageKey="accessibility" />;
}
