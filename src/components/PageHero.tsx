import type { ReactNode } from "react";
import { Container } from "./layout";

/**
 * Standard inner-page banner — charcoal with a restrained gold slip, matching
 * the matchday hero's surface so the site reads as one programme.
 */
export function PageHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-terrace text-swans-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, var(--color-gold) 0 2px, transparent 2px 16px)",
        }}
      />
      <Container className="relative py-14 sm:py-20">
        <div className="reveal max-w-3xl">
          {kicker && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright">
              {kicker}
            </p>
          )}
          <h1 className="display mt-3 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          {lead && (
            <p className="mt-5 max-w-2xl text-base text-swans-white/80 sm:text-lg">
              {lead}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
