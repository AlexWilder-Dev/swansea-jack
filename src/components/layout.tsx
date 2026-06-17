import type { ReactNode } from "react";

/** Page width container — consistent gutters to the 360px floor. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}

/** Vertical rhythm wrapper. `tone` swaps the surface (light/charcoal). */
export function Section({
  children,
  className = "",
  tone = "light",
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "charcoal" | "muted";
  id?: string;
  labelledBy?: string;
}) {
  const tones = {
    light: "bg-swans-white text-terrace",
    muted: "bg-[#efefe9] text-terrace",
    charcoal: "bg-terrace text-swans-white",
  };
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} py-14 sm:py-20 ${className}`}
    >
      {children}
    </section>
  );
}

/** Section heading block: kicker + display title + optional lead. */
export function SectionHeading({
  kicker,
  title,
  lead,
  id,
  tone = "light",
  align = "left",
}: {
  kicker?: string;
  title: string;
  lead?: string;
  id?: string;
  tone?: "light" | "charcoal";
  align?: "left" | "center";
}) {
  const kickerColor = tone === "charcoal" ? "text-gold-bright" : "text-gold";
  const leadColor = tone === "charcoal" ? "text-swans-white/75" : "text-steel";
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {kicker && (
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${kickerColor}`}>
          {kicker}
        </p>
      )}
      <h2 id={id} className="display mt-3 text-3xl sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lead && <p className={`mt-4 text-base sm:text-lg ${leadColor}`}>{lead}</p>}
    </div>
  );
}
