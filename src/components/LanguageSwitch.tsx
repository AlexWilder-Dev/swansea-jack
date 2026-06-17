"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * First-class EN/CY switch. Keeps the visitor on the same page, persists the
 * choice (locale cookie, see routing.ts), and stays fully keyboard operable.
 */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("LangSwitch");
  const activeLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  function switchTo(locale: string) {
    if (locale === activeLocale) return;
    startTransition(() => {
      // Preserve dynamic params (e.g. [slug]) when swapping locale.
      router.replace(
        // @ts-expect-error -- pathname + params is valid for next-intl
        { pathname, params },
        { locale },
      );
    });
  }

  return (
    <div
      className={`inline-flex items-center rounded-full border border-current/20 bg-swans-white/10 p-0.5 ${className}`}
      role="group"
      aria-label={t("label")}
    >
      {routing.locales.map((locale) => {
        const isActive = locale === activeLocale;
        const short = locale === "en" ? t("enShort") : t("cyShort");
        const full = locale === "en" ? t("en") : t("cy");
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            onClick={() => switchTo(locale)}
            aria-pressed={isActive}
            disabled={isPending}
            title={t("switchTo", { language: full })}
            className={`min-w-9 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive
                ? "bg-gold text-terrace"
                : "text-current/70 hover:text-current"
            }`}
          >
            <span aria-hidden>{short}</span>
            <span className="sr-only">{full}</span>
          </button>
        );
      })}
    </div>
  );
}
