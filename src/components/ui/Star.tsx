import { Star } from "lucide-react";

// Revision I5: the same star icon and colour mean "use first" everywhere.
// Always use these components; never draw a star in another way.

/** Static star icon, e.g. in "Uses: yoghurt ★". */
export function StarIcon({ filled = true, className }: { filled?: boolean; className?: string }) {
  return (
    <Star
      aria-hidden
      className={`${filled ? "fill-star text-star" : "text-muted"} ${className ?? "size-5"}`}
    />
  );
}

/** 44×44 star toggle button for "use first". */
export function StarToggle({
  starred,
  onToggle,
  itemName,
}: {
  starred: boolean;
  onToggle: () => void;
  itemName: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={starred}
      aria-label={starred ? `${itemName}: use first (on)` : `${itemName}: mark to use first`}
      className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-amber-50"
    >
      <StarIcon filled={starred} className="size-6" />
    </button>
  );
}
