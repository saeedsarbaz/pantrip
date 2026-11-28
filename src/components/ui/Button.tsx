import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-800",
  secondary: "border border-line bg-surface text-ink hover:bg-canvas active:bg-canvas",
  ghost: "text-brand-700 hover:bg-brand-50 active:bg-brand-50",
  danger: "border border-red-200 bg-surface text-red-700 hover:bg-red-50 active:bg-red-50",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 text-base",
  lg: "min-h-16 px-6 text-lg",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  icon?: ReactNode;
}

function classes({ variant = "primary", size = "md", fullWidth = true }: StyleProps, extra?: string) {
  return [base, variants[variant], sizes[size], fullWidth ? "w-full" : "", extra ?? ""].join(" ");
}

/** A button. Defaults: primary, full width, 48 px tall. */
export function Button({ variant, size, fullWidth, icon, className, children, ...rest }: StyleProps & ComponentProps<"button">) {
  return (
    <button type="button" className={classes({ variant, size, fullWidth }, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
}

/** A link that looks like a button. */
export function ButtonLink({ variant, size, fullWidth, icon, className, children, ...rest }: StyleProps & ComponentProps<typeof Link>) {
  return (
    <Link className={classes({ variant, size, fullWidth }, className)} {...rest}>
      {icon}
      {children}
    </Link>
  );
}
