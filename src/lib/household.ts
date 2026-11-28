import type { Basic, Equipment } from "@/data/types";
import { BASIC_NAMES } from "@/data/ingredients";

// Toast texts for F7 that state the effect of a change on the dish suggestions.

export const EQUIPMENT: { key: Equipment; label: string; article: string }[] = [
  { key: "oven", label: "Oven", article: "an oven" },
  { key: "stove", label: "Stove", article: "a stove" },
  { key: "microwave", label: "Microwave", article: "a microwave" },
];

export const BASICS: Basic[] = ["salt", "oil", "water"];

export function equipmentToast(key: Equipment, available: boolean): string {
  const e = EQUIPMENT.find((x) => x.key === key)!;
  return available
    ? `${e.label} ticked – dishes that need ${e.article} are shown again`
    : `${e.label} unticked – dishes that need ${e.article} are hidden`;
}

export function basicToast(key: Basic, atHome: boolean): string {
  const name = BASIC_NAMES[key];
  return atHome
    ? `${name} ticked – ${key} no longer counts as missing`
    : `${name} unticked – ${key} will count as missing`;
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** "Spicy dishes" or "Dishes with spicy or mushroom". */
function dishesPhrase(dislikes: string[]): string {
  if (dislikes.length === 1) return `${capitalise(dislikes[0])} dishes`;
  return `Dishes with ${dislikes.slice(0, -1).join(", ")} or ${dislikes[dislikes.length - 1]}`;
}

/** I1: toast after saving a member's dislikes, stating the effect on the suggestions. */
export function dislikesSavedToast(name: string, before: string[], after: string[]): string {
  const added = after.filter((d) => !before.includes(d));
  const removed = before.filter((d) => !after.includes(d));
  if (added.length > 0) return `Saved. ${dishesPhrase(added)} will show '${name} won't eat'.`;
  if (removed.length > 0) return `Saved. ${dishesPhrase(removed)} will no longer show '${name} won't eat'.`;
  return "No changes to save";
}
