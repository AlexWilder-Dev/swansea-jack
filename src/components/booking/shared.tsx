"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { ButtonLink, Button } from "@/components/Button";

/** Progress stepper for the booking/coach flows. */
export function Stepper({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <ol className="mb-8 flex flex-wrap gap-x-2 gap-y-2 text-xs font-semibold uppercase tracking-wider">
      {steps.map((label, i) => {
        const state =
          i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`tabular flex h-6 w-6 items-center justify-center rounded-full ${
                state === "current"
                  ? "bg-gold text-terrace"
                  : state === "done"
                    ? "bg-terrace text-swans-white"
                    : "border border-terrace/25 text-steel"
              }`}
            >
              {state === "done" ? "✓" : i + 1}
            </span>
            <span className={state === "todo" ? "text-steel" : "text-terrace"}>
              {label}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="mx-1 text-steel">
                ·
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Labelled form field — input or select, with required + error support. */
export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
  error,
  options,
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  error?: string;
  options?: { value: string; label: string }[];
  placeholder?: string;
  autoComplete?: string;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  const cls =
    "mt-1.5 w-full rounded-sm border border-terrace/25 bg-swans-white px-3 py-2.5 text-terrace outline-none focus-visible:border-gold";
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-terrace">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {options ? (
        <select
          id={id}
          value={value}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={cls}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          id={id}
          value={value}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={cls}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className={cls}
        />
      )}
      {error && (
        <p id={describedBy} className="mt-1 text-sm text-terrace">
          <span className="font-semibold text-gold">!</span> {error}
        </p>
      )}
    </div>
  );
}

/** A consent checkbox — GDPR-minimal, explicit opt-in. */
export function Consent({
  id,
  label,
  checked,
  onChange,
  error,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 text-sm text-steel">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-gold)]"
        />
        <span>{label}</span>
      </label>
      {error && <p className="mt-1 text-sm text-terrace"><span className="font-semibold text-gold">!</span> {error}</p>}
    </div>
  );
}

export type SummaryLine = { label: string; value: string };

/** Order summary box reused on review + checkout. */
export function OrderSummary({
  title,
  lines,
  totalLabel,
  totalValue,
}: {
  title: string;
  lines: SummaryLine[];
  totalLabel: string;
  totalValue: string;
}) {
  return (
    <div className="rounded-md border border-terrace/15 bg-[#efefe9] p-5">
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
        {title}
      </h3>
      <dl className="mt-3 space-y-2 text-sm">
        {lines.map((l) => (
          <div key={l.label} className="flex justify-between gap-4">
            <dt className="text-steel">{l.label}</dt>
            <dd className="text-right font-semibold text-terrace">{l.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex justify-between border-t border-terrace/15 pt-3">
        <span className="font-semibold text-terrace">{totalLabel}</span>
        <span className="tabular font-semibold text-gold">{totalValue}</span>
      </div>
    </div>
  );
}

/**
 * Simulated Stripe-hosted checkout. Deliberately makes clear no real payment is
 * taken and that, in production, card entry happens on Stripe — never here.
 */
export function CheckoutPanel({
  summary,
  onPaid,
  onCancel,
}: {
  summary: ReactNode;
  onPaid: () => void;
  onCancel: () => void;
}) {
  const t = useTranslations("Checkout");
  const [processing, setProcessing] = useState(false);

  function pay() {
    setProcessing(true);
    // Simulate the redirect-to-Stripe-and-back round trip.
    setTimeout(onPaid, 1100);
  }

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      <div>
        <div className="rounded-md border-2 border-dashed border-gold/60 bg-gold/10 p-4 text-sm text-terrace">
          <strong className="font-semibold">{t("title")}.</strong> {t("demoBanner")}
        </div>
        <div className="mt-5 rounded-md border border-terrace/15 bg-swans-white p-5">
          <h3 className="text-sm font-semibold text-terrace">{t("cardLabel")}</h3>
          <div className="mt-3 flex items-center gap-3 rounded-sm border border-terrace/20 bg-[#efefe9] px-3 py-3 text-sm text-steel">
            <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden>
              <rect width="28" height="20" rx="3" fill="var(--color-terrace)" />
              <rect y="5" width="28" height="3" fill="var(--color-gold)" />
            </svg>
            {t("cardPlaceholder")}
          </div>
          <p className="mt-3 text-xs text-steel">{t("stripeNote")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={pay} size="lg" disabled={processing}>
              {processing ? t("processing") : t("payNow")}
            </Button>
            <Button onClick={onCancel} size="lg" variant="outline" disabled={processing}>
              {t("cancel")}
            </Button>
          </div>
        </div>
      </div>
      <div>{summary}</div>
    </div>
  );
}

/** Generate a human-friendly booking reference (demo only). */
export function makeReference(prefix: string): string {
  const rnd = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${rnd}`;
}

/** Confirmation screen with a styled e-ticket stub. */
export function Confirmation({
  reference,
  email,
  ticketTitle,
  ticketLines,
}: {
  reference: string;
  email: string;
  ticketTitle: string;
  ticketLines: SummaryLine[];
}) {
  const t = useTranslations("Checkout");
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {t("confirmedKicker")}
      </p>
      <h2 className="display mt-3 text-3xl sm:text-4xl">{t("confirmedTitle")}</h2>
      <p className="mt-3 text-steel">{t("confirmedLead")}</p>

      {/* E-ticket */}
      <div className="mt-8 overflow-hidden rounded-lg border border-terrace/15 bg-terrace text-left text-swans-white shadow-lg">
        <div className="flex items-center justify-between border-b border-swans-white/15 px-6 py-4">
          <span className="display text-lg text-gold">{ticketTitle}</span>
          <span className="tabular rounded-full bg-gold px-3 py-1 text-xs font-bold text-terrace">
            {reference}
          </span>
        </div>
        <div className="grid gap-6 px-6 py-6 sm:grid-cols-[1fr_auto]">
          <dl className="space-y-2 text-sm">
            {ticketLines.map((l) => (
              <div key={l.label} className="flex gap-2">
                <dt className="w-28 shrink-0 text-swans-white/55">{l.label}</dt>
                <dd className="tabular font-semibold">{l.value}</dd>
              </div>
            ))}
          </dl>
          {/* Faux QR — decorative placeholder for a real scannable code. */}
          <div
            aria-hidden
            className="grid h-24 w-24 grid-cols-6 gap-0.5 self-center rounded bg-swans-white p-1.5"
          >
            {Array.from({ length: 36 }, (_, i) => (
              <span
                key={i}
                className={(i * 7) % 3 === 0 ? "bg-terrace" : "bg-transparent"}
              />
            ))}
          </div>
        </div>
        <p className="border-t border-swans-white/15 px-6 py-3 text-xs text-swans-white/55">
          {t("eTicketNote")}
        </p>
      </div>

      <p className="mt-5 text-sm text-steel">{t("emailedTo", { email })}</p>
      <p className="mt-1 text-xs text-steel">{t("gdprNote")}</p>
      <p className="mt-4 text-sm text-terrace">{t("whatNext")}</p>
      <div className="mt-7">
        <ButtonLink href="/" size="lg" variant="outline">
          {t("backHome")}
        </ButtonLink>
      </div>
    </div>
  );
}
