"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/Button";
import { Field, Consent } from "./shared";

/**
 * Private hire stays an ENQUIRY (bespoke quotes), not an instant booking.
 * Demo: on submit we just show a confirmation — nothing is sent or stored.
 */
export function PrivateHireForm() {
  const t = useTranslations("PrivateHire");
  const [done, setDone] = useState(false);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);

  if (done) {
    return (
      <div className="rounded-md border border-gold/40 bg-gold/10 p-6 text-terrace">
        {t("demoSubmitted")}
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <Field id="ph-date" label={t("dateLabel")} type="date" value={date} onChange={setDate} />
      <Field id="ph-guests" label={t("guestsLabel")} type="number" value={guests} onChange={setGuests} />
      <Field id="ph-name" label={t("nameLabel")} value={name} onChange={setName} required autoComplete="name" />
      <Field id="ph-email" label={t("emailLabel")} type="email" value={email} onChange={setEmail} required autoComplete="email" />
      <Field id="ph-phone" label={t("phoneLabel")} type="tel" value={phone} onChange={setPhone} autoComplete="tel" />
      <div className="sm:col-span-2">
        <Field id="ph-details" label={t("detailsLabel")} type="textarea" value={details} onChange={setDetails} />
      </div>
      <div className="sm:col-span-2">
        <Consent id="ph-consent" label={t("consentLabel")} checked={consent} onChange={setConsent} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={!consent}>
          {t("submit")}
        </Button>
      </div>
    </form>
  );
}
