import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SwanCrest } from "./Crest";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/the_swanseajack" },
  { label: "Facebook", href: "https://facebook.com/the.swanseajack" },
  { label: "TikTok", href: "https://tiktok.com/@theswanseajack" },
  { label: "X", href: "https://x.com/the_swanseajack" },
];

const LEGAL = [
  { href: "/privacy", key: "legalPrivacy" },
  { href: "/cookies", key: "legalCookies" },
  { href: "/accessibility", key: "legalAccessibility" },
  { href: "/terms", key: "legalTerms" },
] as const;

export function SiteFooter() {
  const t = useTranslations("Footer");
  const phone = t("phone");

  return (
    <footer className="bg-terrace text-swans-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <SwanCrest className="h-9 w-9 text-gold" />
            <span className="display text-xl">The Swansea Jack</span>
          </div>
          <p className="mt-4 text-sm text-swans-white/70">{t("partnership")}</p>
          <address className="mt-4 not-italic text-sm text-swans-white/80">
            {t("address")}
            <br />
            <a className="tabular hover:text-gold" href={`tel:${phone.replace(/\s/g, "")}`}>
              {phone}
            </a>
            <br />
            <a className="hover:text-gold" href={`mailto:${t("email")}`}>
              {t("email")}
            </a>
          </address>
        </div>

        <div>
          <h2 className="display text-lg text-gold">{t("hoursTitle")}</h2>
          <ul className="mt-4 space-y-1.5 text-sm text-swans-white/80">
            <li>{t("hoursWeek")}</li>
            <li>{t("hoursWeekend")}</li>
            <li className="font-semibold text-swans-white">{t("hoursMatchday")}</li>
          </ul>
        </div>

        <div>
          <h2 className="display text-lg text-gold">{t("followUs")}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="text-swans-white/80 hover:text-gold"
                  rel="me noopener noreferrer"
                  target="_blank"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-swans-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-swans-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{t("company")}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
