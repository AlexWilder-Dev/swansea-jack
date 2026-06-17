import { useTranslations } from "next-intl";

/**
 * The single sanctioned amber accent: a functional "LIVE" indicator with a
 * subtle pulse. This is the ONLY place warm-amber is allowed to read as a
 * status colour — never reach for red.
 */
export function LivePill({ className = "" }: { className?: string }) {
  const t = useTranslations("Hero.live");
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-terrace/85 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-swans-white ${className}`}
    >
      <span
        aria-hidden
        className="live-dot inline-block h-2 w-2 rounded-full bg-live"
      />
      <span className="text-live">{t("pill")}</span>
      <span className="sr-only">— {t("now")}</span>
    </span>
  );
}
