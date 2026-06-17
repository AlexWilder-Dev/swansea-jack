import { Link } from "@/i18n/navigation";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "onDark" | "outline" | "outlineLight";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wide transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "text-sm px-5 py-2.5 rounded-sm",
  lg: "text-base px-7 py-3.5 rounded-sm",
};

const variants: Record<Variant, string> = {
  // Gold on charcoal text — the one signature CTA, used with restraint.
  primary:
    "bg-gold text-terrace hover:bg-gold-bright hover:-translate-y-0.5 shadow-[0_2px_0_0_var(--color-terrace)]",
  // Charcoal solid for use on light surfaces.
  onDark:
    "bg-terrace text-swans-white hover:bg-terrace-800 hover:-translate-y-0.5",
  // Outline for secondary action on light surfaces.
  outline:
    "border-2 border-terrace text-terrace hover:bg-terrace hover:text-swans-white",
  // Outline for secondary action on dark surfaces.
  outlineLight:
    "border-2 border-swans-white/70 text-swans-white hover:bg-swans-white hover:text-terrace",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
