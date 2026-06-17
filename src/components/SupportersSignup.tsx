"use client";

import { useTranslations, useFormatter, useLocale } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/Button";
import { Field, Consent, makeReference } from "@/components/booking/shared";
import { SwanCrest } from "@/components/Crest";

/**
 * Supporters Club — FREE registration (confirmed). No payment, no auth in v1.
 * Demo: on submit we show a member card; nothing is stored. Architected so paid
 * tiers (Stripe subscriptions) can be added later without reworking this UI.
 */
export function SupportersSignup() {
  const t = useTranslations("Supporters");
  const format = useFormatter();
  const locale = useLocale();

  const [done, setDone] = useState(false);
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [lang, setLang] = useState(locale);
  const [marketing, setMarketing] = useState(true);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [memberNo] = useState(() => makeReference("JA"));

  function submit() {
    const e: Record<string, string> = {};
    if (!first.trim()) e.first = t("requiredField");
    if (!email.trim()) e.email = t("requiredField");
    if (!consent) e.consent = t("consentRequired");
    setErrors(e);
    if (Object.keys(e).length === 0) setDone(true);
  }

  if (done) {
    return (
      <div className="reveal">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {t("confirmedKicker")}
        </p>
        <h2 className="display mt-3 text-3xl sm:text-4xl">{t("confirmedTitle")}</h2>
        <p className="mt-3 text-steel">{t("confirmedLead")}</p>

        <div className="mt-7 max-w-md overflow-hidden rounded-lg bg-terrace text-swans-white shadow-lg">
          <div className="flex items-center justify-between px-6 pt-6">
            <SwanCrest className="h-10 w-10 text-gold" />
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-terrace">
              {t("freeBadge")}
            </span>
          </div>
          <div className="px-6 pb-6 pt-4">
            <p className="text-xs uppercase tracking-[0.18em] text-swans-white/55">
              {t("memberCardTitle")}
            </p>
            <p className="display mt-1 text-2xl">
              {first} {last}
            </p>
            <dl className="tabular mt-4 grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-swans-white/55">{t("memberNo")}</dt>
                <dd className="font-semibold text-gold">{memberNo}</dd>
              </div>
              <div>
                <dt className="text-swans-white/55">{t("memberSince")}</dt>
                <dd className="font-semibold">
                  {format.dateTime(new Date(), { year: "numeric", month: "short" })}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <p className="mt-5 text-sm text-steel">{t("emailedTo", { email })}</p>
        <p className="mt-1 text-xs text-steel">{t("paidTiersNote")}</p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <Field id="su-first" label={t("firstNameLabel")} value={first} onChange={setFirst} required error={errors.first} autoComplete="given-name" />
      <Field id="su-last" label={t("lastNameLabel")} value={last} onChange={setLast} autoComplete="family-name" />
      <div className="sm:col-span-2">
        <Field id="su-email" label={t("emailLabel")} type="email" value={email} onChange={setEmail} required error={errors.email} autoComplete="email" />
      </div>
      <Field id="su-postcode" label={t("postcodeLabel")} value={postcode} onChange={setPostcode} autoComplete="postal-code" />
      <Field
        id="su-lang"
        label={t("languageLabel")}
        value={lang}
        onChange={setLang}
        options={[
          { value: "en", label: "English" },
          { value: "cy", label: "Cymraeg" },
        ]}
      />
      <div className="sm:col-span-2 space-y-3">
        <Consent id="su-marketing" label={t("marketingLabel")} checked={marketing} onChange={setMarketing} />
        <Consent id="su-consent" label={t("consentLabel")} checked={consent} onChange={setConsent} error={errors.consent} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg">{t("submit")}</Button>
      </div>
    </form>
  );
}
