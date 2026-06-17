import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("Common");
  return (
    <a
      href="#main"
      className="skip-link rounded-sm bg-terrace px-3 py-2 text-sm font-semibold text-swans-white"
    >
      {t("skipToContent")}
    </a>
  );
}
