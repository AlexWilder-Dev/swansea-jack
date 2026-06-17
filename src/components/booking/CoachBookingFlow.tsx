"use client";

import { useTranslations, useFormatter } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/Button";
import {
  Stepper,
  Field,
  Consent,
  OrderSummary,
  CheckoutPanel,
  Confirmation,
  makeReference,
  type SummaryLine,
} from "./shared";

export type CoachTripView = {
  id: string;
  type: "home-shuttle" | "away-day";
  title: string;
  departs: string;
  from: string;
  seatsLeft: number;
  includes: string[];
};

export function CoachBookingFlow({ trips }: { trips: CoachTripView[] }) {
  const t = useTranslations("Coach");
  const tc = useTranslations("Checkout");
  const format = useFormatter();

  const [step, setStep] = useState(0);
  const [tripId, setTripId] = useState<string | null>(null);
  const [qty, setQty] = useState("1");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference] = useState(() => makeReference("SJ-C"));

  const trip = trips.find((x) => x.id === tripId);
  const steps = [t("kicker"), t("reviewTitle"), tc("title"), tc("confirmedKicker")];

  function startTrip(id: string) {
    setTripId(id);
    setStep(1);
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = t("requiredField");
    if (!email.trim()) e.email = t("requiredField");
    if (!consent) e.consent = t("consentRequired");
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const summaryLines: SummaryLine[] = trip
    ? [
        { label: t("tripLabel"), value: trip.title },
        { label: t("departs"), value: format.dateTime(new Date(trip.departs), "kickoff") },
        { label: t("from"), value: trip.from },
        { label: t("seatsLabel"), value: qty },
        { label: t("perSeat"), value: t("priceValue") },
      ]
    : [];

  return (
    <div>
      {step > 0 && <Stepper steps={steps} current={step} />}
      <p className="mb-6 rounded-md border-2 border-dashed border-gold/50 bg-gold/5 p-4 text-sm text-steel">
        {t("demoNote")}
      </p>

      {step === 0 && (
        <>
          {trips.length === 0 ? (
            <p className="text-steel">{t("noTrips")}</p>
          ) : (
            <ul className="grid gap-5 md:grid-cols-2">
              {trips.map((trip) => {
                const soldOut = trip.seatsLeft <= 0;
                const low = trip.seatsLeft > 0 && trip.seatsLeft <= 10;
                return (
                  <li key={trip.id} className="flex flex-col rounded-md border border-terrace/12 bg-swans-white p-6 shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-terrace px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-swans-white">
                        {trip.type === "home-shuttle" ? t("homeShuttle") : t("awayDay")}
                      </span>
                      {low && (
                        <span className="rounded-full bg-live/20 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-terrace">
                          {t("almostGone")}
                        </span>
                      )}
                    </div>
                    <h3 className="display mt-3 text-xl">{trip.title}</h3>
                    <dl className="tabular mt-3 space-y-1 text-sm text-steel">
                      <div className="flex gap-2">
                        <dt className="w-20 text-steel/80">{t("departs")}</dt>
                        <dd className="font-semibold text-terrace">{format.dateTime(new Date(trip.departs), "kickoff")}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="w-20 text-steel/80">{t("from")}</dt>
                        <dd className="font-semibold text-terrace">{trip.from}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-sm text-steel">
                      {t("includesTitle")}: {t("includePint")} · {t("includeBite")}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-terrace/10 pt-4">
                      <span className="tabular text-sm font-semibold text-gold">{t("priceValue")}</span>
                      <span className={`tabular text-sm font-semibold ${low ? "text-terrace" : "text-steel"}`}>
                        {soldOut ? t("soldOut") : t("seatsLeft", { n: trip.seatsLeft })}
                      </span>
                    </div>
                    <div className="mt-4">
                      <Button onClick={() => startTrip(trip.id)} size="md" disabled={soldOut}>
                        {t("selectCta")}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-6 text-xs text-steel">{t("refundNote")}</p>
        </>
      )}

      {step === 1 && trip && (
        <div className="grid gap-6 md:grid-cols-[1fr_360px]">
          <form
            className="space-y-5"
            onSubmit={(ev) => {
              ev.preventDefault();
              if (validate()) setStep(2);
            }}
          >
            <h3 className="display text-2xl">{t("reviewTitle")}</h3>
            <Field
              id="qty"
              label={t("qtyLabel")}
              value={qty}
              onChange={setQty}
              options={Array.from({ length: Math.min(8, trip.seatsLeft) }, (_, i) => ({
                value: String(i + 1),
                label: String(i + 1),
              }))}
            />
            <Field id="lead-name" label={t("leadNameLabel")} value={name} onChange={setName} required error={errors.name} autoComplete="name" />
            <Field id="lead-email" label={t("emailLabel")} type="email" value={email} onChange={setEmail} required error={errors.email} autoComplete="email" />
            <Field id="lead-phone" label={t("phoneLabel")} type="tel" value={phone} onChange={setPhone} autoComplete="tel" />
            <Consent id="coach-consent" label={t("consentLabel")} checked={consent} onChange={setConsent} error={errors.consent} />
            <div className="flex flex-wrap gap-3">
              <Button type="submit" size="lg">{t("continuePayment")}</Button>
              <Button type="button" onClick={() => setStep(0)} size="lg" variant="outline">{t("back")}</Button>
            </div>
          </form>
          <OrderSummary title={tc("orderSummary")} lines={summaryLines} totalLabel={tc("total")} totalValue={tc("totalValue")} />
        </div>
      )}

      {step === 2 && trip && (
        <CheckoutPanel
          summary={<OrderSummary title={tc("orderSummary")} lines={summaryLines} totalLabel={tc("total")} totalValue={tc("totalValue")} />}
          onPaid={() => setStep(3)}
          onCancel={() => setStep(1)}
        />
      )}

      {step === 3 && trip && (
        <Confirmation
          reference={reference}
          email={email}
          ticketTitle={trip.type === "home-shuttle" ? t("homeShuttle") : t("awayDay")}
          ticketLines={summaryLines}
        />
      )}
    </div>
  );
}
