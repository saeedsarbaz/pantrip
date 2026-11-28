"use client";

import { Search, X } from "lucide-react";
import type { KeyboardEvent } from "react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label: string; // accessible label
  onEnter?: () => void;
  autoFocus?: boolean;
}

/** Search input with a magnifier icon and a clear (×) button. 16 px text so iOS does not zoom. */
export function SearchField({ value, onChange, placeholder, label, onEnter, autoFocus }: SearchFieldProps) {
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onEnter) {
      e.preventDefault();
      onEnter();
    }
  };

  return (
    <div className="relative">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
      <input
        type="search"
        name="search"
        enterKeyHint="search"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        autoCorrect="off"
        className="min-h-12 w-full rounded-2xl border border-line bg-surface pr-12 pl-12 text-base text-ink placeholder:text-muted focus:border-brand-600 focus:outline-2 focus:outline-brand-600/30 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-0.5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-ink"
        >
          <X aria-hidden className="size-5" />
        </button>
      )}
    </div>
  );
}
