import type { ComponentProps, ReactNode } from "react";
import { X } from "lucide-react";

interface ChipProps extends Omit<ComponentProps<"button">, "children"> {
  selected?: boolean;
  children: ReactNode;
}

/** Selectable pill, e.g. category filters or time choices. */
export function Chip({ selected = false, className, children, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-base font-medium transition-colors ${
        selected
          ? "border-brand-700 bg-brand-700 text-white"
          : "border-line bg-surface text-ink hover:bg-canvas"
      } ${className ?? ""}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Non-interactive chip with a remove (×) button, e.g. a dislike "spicy ×". */
export function RemovableChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex min-h-11 items-center gap-1 rounded-full bg-brand-50 pl-4 text-base font-medium text-brand-800">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="flex size-11 items-center justify-center rounded-full hover:bg-brand-100"
      >
        <X aria-hidden className="size-4" />
      </button>
    </span>
  );
}
