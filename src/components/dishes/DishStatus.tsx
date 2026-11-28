import { Ban, CircleCheck, ShoppingBasket, Users } from "lucide-react";
import { StarIcon } from "@/components/ui/Star";
import { ingredientName } from "@/data/ingredients";
import { joinNames, type DishEvaluation } from "@/lib/cooking";

const pill = "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold";

/** "Ready" (green) or "N missing" (amber). */
export function MissingBadge({ missingCount }: { missingCount: number }) {
  return missingCount === 0 ? (
    <span className={`${pill} bg-brand-50 text-ready`}>
      <CircleCheck aria-hidden className="size-4" /> Ready
    </span>
  ) : (
    <span className={`${pill} bg-amber-50 text-missing`}>
      <ShoppingBasket aria-hidden className="size-4" /> {missingCount} missing
    </span>
  );
}

/** "Everyone eats" or "<Name> won't eat" (red). */
export function EatersBadge({ wontEat }: { wontEat: DishEvaluation["wontEat"] }) {
  return wontEat.length === 0 ? (
    <span className={`${pill} bg-brand-50 text-ready`}>
      <Users aria-hidden className="size-4" /> Everyone eats
    </span>
  ) : (
    <span className={`${pill} bg-red-50 text-wont-eat`}>
      <Ban aria-hidden className="size-4" /> {joinNames(wontEat.map((m) => m.name))} won&apos;t eat
    </span>
  );
}

/** "Uses: yoghurt ★" – starred pantry items the dish uses (same star as everywhere, I5). */
export function UsesStarred({ ids }: { ids: string[] }) {
  if (ids.length === 0) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-1 text-sm text-ink">
      <span className="text-muted">Uses:</span>
      {ids.map((id, i) => (
        <span key={id} className="inline-flex items-center gap-0.5">
          {ingredientName(id).toLowerCase()}
          <StarIcon className="size-4" />
          {i < ids.length - 1 && ","}
        </span>
      ))}
    </p>
  );
}

export function DishStatus({ evaluation }: { evaluation: DishEvaluation }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <MissingBadge missingCount={evaluation.missingIds.length} />
      <EatersBadge wontEat={evaluation.wontEat} />
    </div>
  );
}
