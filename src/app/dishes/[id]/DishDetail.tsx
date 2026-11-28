"use client";

import { ArrowRight, BookOpen, Check, Clock, ShoppingCart, Snowflake, Utensils, X } from "lucide-react";
import { Screen } from "@/components/layout/Screen";
import { DishImage } from "@/components/dishes/DishImage";
import { DishStatus, UsesStarred } from "@/components/dishes/DishStatus";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useUi } from "@/components/ui/UiProvider";
import { getDish } from "@/data/dishes";
import { BASIC_NAMES, ingredientName } from "@/data/ingredients";
import { evaluateDish, ingredientStatus } from "@/lib/cooking";
import { useStore } from "@/state/StoreProvider";

// F5 Dish detail (task T2; swap sheet F6 comes in M3)
export function DishDetail({ dishId }: { dishId: string }) {
  const { state, addMissingToList } = useStore();
  const { showToast, showUnderDevelopment } = useUi();
  const dish = getDish(dishId);

  if (!dish) {
    return (
      <Screen title="Dish not found" backHref="/dishes">
        <ButtonLink href="/dishes">Back to dishes</ButtonLink>
      </Screen>
    );
  }

  const evaluation = evaluateDish(state, dish);
  const missingCount = evaluation.missingIds.length;
  const allMissingOnList =
    missingCount > 0 &&
    evaluation.missingIds.every((id) =>
      state.shoppingList.some((item) => item.ingredientId === id && item.dishId === dish.id),
    );

  const addMissing = () => {
    const added = addMissingToList(dish.id);
    showToast(
      added.length > 0 ? `Added to your list: ${added.join(", ")}` : "Already on your list",
      { label: "View list", href: "/list" },
    );
  };

  return (
    <Screen title={dish.name} backHref="/dishes">
      <DishImage dishId={dish.id} size="hero" />

      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-3 text-base text-muted">
          <span className="flex items-center gap-1">
            <Clock aria-hidden className="size-4" /> {dish.minutes} min
          </span>
          <span className="flex items-center gap-1">
            <Utensils aria-hidden className="size-4" /> {dish.servings} servings
          </span>
        </p>
        <DishStatus evaluation={evaluation} />
        <UsesStarred ids={evaluation.usesStarredIds} />
        {dish.needsPrep && dish.prepNote && (
          <p className="flex items-center gap-1.5 text-base text-muted">
            <Snowflake aria-hidden className="size-4 shrink-0" /> {dish.prepNote}
          </p>
        )}
      </div>

      <Card className="p-2">
        <h2 className="px-2 pt-1 pb-1 text-lg font-semibold">Ingredients</h2>
        <ul className="divide-y divide-line">
          {dish.ingredients.map(({ ingredientId }) => {
            const status = ingredientStatus(state, dish, ingredientId);
            const name = ingredientName(ingredientId);
            const isBasic = ingredientId in BASIC_NAMES;

            if (status.kind === "missing") {
              return (
                <li key={ingredientId} className="flex min-h-13 items-center gap-3 px-2">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-wont-eat">
                    <X aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-base text-ink">{name}</span>
                    <span className="text-sm text-missing">Missing</span>
                  </span>
                  {status.swapOptions.length > 0 && (
                    <button
                      type="button"
                      onClick={showUnderDevelopment}
                      className="min-h-11 rounded-xl px-3 text-base font-semibold text-brand-700 underline underline-offset-4 hover:bg-brand-50"
                    >
                      Swap
                    </button>
                  )}
                </li>
              );
            }

            return (
              <li key={ingredientId} className="flex min-h-13 items-center gap-3 px-2">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-ready">
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
                <span className="flex flex-1 flex-col">
                  {status.kind === "swapped" ? (
                    <span className="flex items-center gap-1 text-base text-ink">
                      {name} <ArrowRight aria-label="swapped for" className="size-4" />{" "}
                      {ingredientName(status.substituteId)}
                    </span>
                  ) : (
                    <span className="text-base text-ink">{name}</span>
                  )}
                  {isBasic && <span className="text-sm text-muted">Always at home</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </Card>

      <div className="sticky bottom-0 -mx-4 mt-auto flex flex-col gap-2 bg-canvas/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur">
        {missingCount > 0 &&
          (allMissingOnList ? (
            <ButtonLink href="/list" variant="secondary" icon={<Check aria-hidden className="size-5" />}>
              Missing items are on your list – View list
            </ButtonLink>
          ) : (
            <Button onClick={addMissing} icon={<ShoppingCart aria-hidden className="size-5" />}>
              Add all missing to list ({missingCount})
            </Button>
          ))}
        <Button variant="secondary" onClick={showUnderDevelopment} icon={<BookOpen aria-hidden className="size-5" />}>
          See recipe
        </Button>
      </div>
    </Screen>
  );
}
