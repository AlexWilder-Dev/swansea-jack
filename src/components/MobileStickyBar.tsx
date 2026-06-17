import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const PHONE = "01792 969 737";

/**
 * Mobile-only sticky action bar: tap-to-call + Book. Most matchday traffic is
 * on a phone on the way to or from the ground — keep the two key actions in
 * thumb reach. Hidden for keyboard/desktop where the header CTA suffices.
 */
export function MobileStickyBar() {
  const t = useTranslations("Nav");
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-terrace/15 bg-swans-white/95 backdrop-blur lg:hidden">
      <a
        href={`tel:${PHONE.replace(/\s/g, "")}`}
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold uppercase tracking-wide text-terrace"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="currentColor">
          <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z" />
        </svg>
        {t("callUs")}
      </a>
      <Link
        href="/book"
        className="flex items-center justify-center bg-gold py-3.5 text-sm font-semibold uppercase tracking-wide text-terrace"
      >
        {t("primaryCta")}
      </Link>
    </div>
  );
}
