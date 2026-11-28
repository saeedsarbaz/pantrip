import type { ComponentProps } from "react";

/** Rounded white card. */
export function Card({ className, ...rest }: ComponentProps<"div">) {
  return <div className={`rounded-3xl border border-line bg-surface p-4 shadow-sm ${className ?? ""}`} {...rest} />;
}
