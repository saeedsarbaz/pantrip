import { getDish } from "@/data/dishes";
import type { AppState, ShoppingItem } from "@/data/types";

// Sharing the shopping list (revision I4). Nothing is really sent.

export interface ShareOption {
  id: string; // "dish:<dishId>" or "all"
  label: string; // "Only items for Chicken sauté" / "Whole list"
  dishId?: string;
  items: ShoppingItem[];
}

/** Dish names of an item, e.g. "Chicken sauté, Köfte with rice". */
export function itemDishNames(item: ShoppingItem): string {
  return item.dishIds.map((id) => getDish(id)?.name ?? id).join(", ");
}

/**
 * What can be sent: one option per dish that has items on the list, then "Whole list".
 * Items ticked as bought are left out. Items without a dish (Milk) are only in "Whole list".
 */
export function shareOptions(state: AppState): ShareOption[] {
  const toBuy = state.shoppingList.filter((i) => !i.checked);
  const dishIds = [...new Set(toBuy.flatMap((i) => i.dishIds))];
  const perDish = dishIds.map((dishId) => ({
    id: `dish:${dishId}`,
    label: `Only items for ${getDish(dishId)?.name ?? dishId}`,
    dishId,
    items: toBuy.filter((i) => i.dishIds.includes(dishId)),
  }));
  const whole = toBuy.length > 0 ? [{ id: "all", label: "Whole list", items: toBuy }] : [];
  return [...perDish, ...whole];
}

/** The simulated message: a heading line and one line per item. */
export function shareMessage(option: ShareOption): { heading: string; lines: string[] } {
  if (option.dishId) {
    return {
      heading: `Shopping list for ${getDish(option.dishId)?.name}:`,
      lines: option.items.map((i) => i.name),
    };
  }
  return {
    heading: "Shopping list:",
    lines: option.items.map((i) => (i.dishIds.length > 0 ? `${i.name} (${itemDishNames(i)})` : i.name)),
  };
}
