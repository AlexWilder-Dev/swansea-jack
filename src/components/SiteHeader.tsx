"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { ButtonLink } from "./Button";
import { LanguageSwitch } from "./LanguageSwitch";
import { SwanCrest } from "./Crest";

const NAV = [
  { href: "/whats-on", key: "whatsOn" },
  { href: "/book", key: "book" },
  { href: "/travel", key: "travel" },
  { href: "/supporters", key: "supporters" },
  { href: "/menus", key: "menus" },
  { href: "/shop", key: "shop" },
  { href: "/about", key: "about" },
] as const;

const PHONE = "01792 969 737";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-terrace/10 bg-swans-white/90 backdrop-blur supports-[backdrop-filter]:bg-swans-white/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label={t("home")}
        >
          <SwanCrest className="h-9 w-9 text-terrace" />
          <span className="display text-xl leading-none text-terrace sm:text-2xl">
            The Swansea Jack
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="ml-auto hidden items-center gap-5 lg:flex"
          aria-label="Primary"
        >
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-semibold tracking-wide transition-colors hover:text-gold ${
                  active ? "text-gold" : "text-terrace/80"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        {/* Right cluster (desktop) */}
        <div className="ml-auto hidden items-center gap-3 lg:ml-4 lg:flex">
          <LanguageSwitch className="text-terrace" />
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="tabular text-sm font-medium text-terrace/80 hover:text-gold"
            aria-label={`${t("callUs")} ${PHONE}`}
          >
            {PHONE}
          </a>
          <ButtonLink href="/book" size="md">
            {t("primaryCta")}
          </ButtonLink>
        </div>

        {/* Mobile cluster */}
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <LanguageSwitch className="text-terrace" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-terrace/20 text-terrace"
          >
            <span className="sr-only">
              {open ? t("closeMenu") : t("openMenu")}
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
              {open ? (
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6h18M3 12h18M3 18h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="border-t border-terrace/10 bg-swans-white px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            <li>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="block border-b border-terrace/10 py-3 text-base font-semibold text-terrace"
              >
                {t("home")}
              </Link>
            </li>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-terrace/10 py-3 text-base font-semibold text-terrace"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <ButtonLink href="/book" size="lg" onClick={() => setOpen(false)}>
              {t("primaryCta")}
            </ButtonLink>
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="tabular text-center text-sm font-medium text-terrace/80"
            >
              {t("callUs")} · {PHONE}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
