"use client";

import { useUi } from "@/components/ui/UiProvider";
import { ingredientName } from "@/data/ingredients";
import { useStore } from "@/state/StoreProvider";

/**
 * Pantry actions with their feedback toasts, shared by Home (F1), Pantry (F2) and the
 * pantry sheets so the wording is the same everywhere.
 */
export function usePantryActions() {
  const store = useStore();
  const { showToast } = useUi();

  return {
    /** Returns "exists" (and changes nothing) if the item is already in the pantry (I2). */
    add(ingredientId: string): "added" | "exists" {
      const result = store.addToPantry(ingredientId);
      if (result === "added") showToast(`${ingredientName(ingredientId)} added to your pantry`);
      return result;
    },
    markBoughtAgain(ingredientId: string) {
      store.markBoughtAgain(ingredientId);
      showToast(`${ingredientName(ingredientId)} marked as bought again`);
    },
    toggleStar(ingredientId: string) {
      const name = ingredientName(ingredientId);
      const starred = store.toggleStar(ingredientId);
      showToast(starred ? `${name} marked to use first – shown under “Use soon”` : `${name} no longer marked to use first`);
    },
    remove(ingredientId: string) {
      store.removeFromPantry(ingredientId);
      showToast(`${ingredientName(ingredientId)} removed from your pantry`);
    },
  };
}
