"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/Button";
import type { Booth } from "@/data/booths";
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

type Props = { booths: Booth[]; slots: string[]; partySizes: number[] };

export function BoothBookingFlow({ booths, slots, partySizes }: Props) {
  const t = useTranslations("Booking");
  const tc = useTranslations("Checkout");
  const [step, setStep] = useState(0);

  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(slots[0]);
  const [party, setParty] = useState(String(partySizes[0]));
  const [boothId, setBoothId] = useState(booths[0]?.id ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference] = useState(() => makeReference("SJ-B"));

  const booth = booths.find((b) => b.id === boothId);
  const steps = [t("stepDetails"), t("stepReview"), t("stepPayment"), t("stepDone")];

  function validate() {
    const e: Record<string, string> = {};
    if (!date) e.date = t("requiredField");
    if (!name.trim()) e.name = t("requiredField");
    if (!email.trim()) e.email = t("requiredField");
    if (!consent) e.consent = t("consentRequired");
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const summaryLines: SummaryLine[] = [
    { label: t("dateLabel"), value: date || "—" },
    { label: t("slotLabel"), value: slot },
    { label: t("partyLabel"), value: t("partyUnit", { count: Number(party) }) },
    { label: t("boothLabel"), value: booth?.name ?? "—" },
    { label: t("minSpend"), value: t("minSpendValue") },
  ];

  return (
    <div>
      <Stepper steps={steps} current={step} />
      <p className="mb-6 rounded-md border-2 border-dashed border-gold/50 bg-gold/5 p-4 text-sm text-steel">
        {t("demoNote")}
      </p>

      {step === 0 && (
        <form
          className="grid gap-8 lg:grid-cols-2"
          onSubmit={(ev) => {
            ev.preventDefault();
            if (validate()) setStep(1);
          }}
        >
          <div className="space-y-5">
            <div className="rounded-md border border-gold/40 bg-gold/10 p-4 text-sm text-terrace">
              {t("matchdayNote")}
            </div>
            <Field id="date" label={t("dateLabel")} type="date" value={date} onChange={setDate} required error={errors.date} />
            <Field
              id="slot"
              label={t("slotLabel")}
              value={slot}
              onChange={setSlot}
              options={slots.map((s) => ({ value: s, label: s }))}
            />
            <Field
              id="party"
              label={t("partyLabel")}
              value={party}
              onChange={setParty}
              options={partySizes.map((n) => ({
                value: String(n),
                label: t("partyUnit", { count: n }),
              }))}
            />
            <fieldset>
              <legend className="text-sm font-semibold text-terrace">{t("boothLabel")}</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {booths.map((b) => {
                  const selected = b.id === boothId;
                  return (
                    <label
                      key={b.id}
                      className={`cursor-pointer rounded-md border p-4 transition-colors ${
                        selected ? "border-gold bg-gold/10" : "border-terrace/20 hover:border-terrace/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="booth"
                        value={b.id}
                        checked={selected}
                        onChange={() => setBoothId(b.id)}
                        className="sr-only"
                      />
                      <span className="block font-semibold text-terrace">{b.name}</span>
                      <span className="mt-1 block text-xs text-steel">
                        {t("boothSeats", { seats: b.seats })}
                        {b.hasTV ? ` · ${t("boothTV")}` : ""}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="space-y-5">
            <h3 className="display text-xl">{t("yourDetails")}</h3>
            <Field id="name" label={t("nameLabel")} value={name} onChange={setName} required error={errors.name} autoComplete="name" />
            <Field id="email" label={t("emailLabel")} type="email" value={email} onChange={setEmail} required error={errors.email} autoComplete="email" />
            <Field id="phone" label={t("phoneLabel")} type="tel" value={phone} onChange={setPhone} autoComplete="tel" />
            <Field id="notes" label={t("notesLabel")} type="textarea" value={notes} onChange={setNotes} />
            <Consent id="consent" label={t("consentLabel")} checked={consent} onChange={setConsent} error={errors.consent} />
            <Button type="submit" size="lg">{t("continueReview")}</Button>
          </div>
        </form>
      )}

      {step === 1 && (
        <div className="grid gap-6 md:grid-cols-[1fr_360px]">
          <div>
            <h3 className="display text-2xl">{t("reviewTitle")}</h3>
            <dl className="mt-4 space-y-2 text-sm">
              {[
                [t("nameLabel"), name],
                [t("emailLabel"), email],
                [t("phoneLabel"), phone || "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-terrace/10 py-2">
                  <dt className="text-steel">{k}</dt>
                  <dd className="font-semibold text-terrace">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 rounded-md bg-[#efefe9] p-4 text-sm">
              <span className="font-semibold text-terrace">{t("depositLabel")}: </span>
              <span className="tabular text-gold">{t("depositValue")}</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setStep(2)} size="lg">{t("continuePayment")}</Button>
              <Button onClick={() => setStep(0)} size="lg" variant="outline">{t("back")}</Button>
            </div>
          </div>
          <OrderSummary title={tc("orderSummary")} lines={summaryLines} totalLabel={tc("total")} totalValue={tc("totalValue")} />
        </div>
      )}

      {step === 2 && (
        <CheckoutPanel
          summary={<OrderSummary title={tc("orderSummary")} lines={summaryLines} totalLabel={tc("total")} totalValue={tc("totalValue")} />}
          onPaid={() => setStep(3)}
          onCancel={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <Confirmation
          reference={reference}
          email={email}
          ticketTitle={booth?.name ?? t("kicker")}
          ticketLines={summaryLines}
        />
      )}
    </div>
  );
}
