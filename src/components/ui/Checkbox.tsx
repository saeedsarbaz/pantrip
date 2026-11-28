import type { ReactNode } from "react";
import { Check } from "lucide-react";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
  /** Strike through the label when checked (shopping list). */
  strikeWhenChecked?: boolean;
}

/** Large tappable checkbox row (whole row is the tap target). */
export function Checkbox({ checked, onChange, label, description, strikeWhenChecked }: CheckboxProps) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center gap-3 py-1.5">
      <input
        type="checkbox"
        name={typeof label === "string" ? label : undefined}
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={`flex size-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-600 ${
          checked ? "border-brand-700 bg-brand-700 text-white" : "border-muted/50 bg-surface"
        }`}
      >
        {checked && <Check className="size-5" strokeWidth={3} />}
      </span>
      <span className="flex flex-col">
        <span className={`text-base text-ink ${strikeWhenChecked && checked ? "text-muted line-through" : ""}`}>
          {label}
        </span>
        {description && <span className="text-sm text-muted">{description}</span>}
      </span>
    </label>
  );
}
