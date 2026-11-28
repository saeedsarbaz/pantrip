import { CookingPot } from "lucide-react";

// No dish photos: a calm coloured placeholder with an icon, colour picked per dish.
const COLOURS = [
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
  "bg-orange-100 text-orange-700",
  "bg-lime-100 text-lime-700",
  "bg-rose-100 text-rose-700",
  "bg-sky-100 text-sky-700",
];

function colourFor(dishId: string) {
  const sum = [...dishId].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return COLOURS[sum % COLOURS.length];
}

export function DishImage({ dishId, size = "thumb" }: { dishId: string; size?: "thumb" | "hero" }) {
  return (
    <div
      aria-hidden
      className={`flex shrink-0 items-center justify-center ${colourFor(dishId)} ${
        size === "hero" ? "h-44 w-full rounded-3xl" : "size-18 rounded-2xl"
      }`}
    >
      <CookingPot className={size === "hero" ? "size-14" : "size-8"} strokeWidth={1.75} />
    </div>
  );
}
