// The global app store: a tiny external store persisted to localStorage.
// React components read it through `useStore()` (see StoreProvider.tsx).
// Every data change goes through one of the `actions` below.

import { getDish } from "@/data/dishes";
import { ingredientName } from "@/data/ingredients";
import { createSeedState } from "@/data/seed";
import type { AppState, Basic, Equipment, LogEntry, TonightChoices } from "@/data/types";
import { isInPantry, missingIngredientIds } from "@/lib/cooking";

export const STORAGE_KEY = "pantrip-state-v1";
const MAX_LOG_ENTRIES = 500;

let state: AppState | null = null;
const listeners = new Set<() => void>();

function load(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed?.version === 1) return parsed;
    }
  } catch {
    // Corrupt or blocked storage: fall back to seed data.
  }
  return createSeedState();
}

function save(next: AppState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: keep working in memory.
  }
}

export function getSnapshot(): AppState {
  if (!state) state = load();
  return state;
}

/** On the server there is no localStorage, so there is no state yet. */
export function getServerSnapshot(): AppState | null {
  return null;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function update(updater: (s: AppState) => AppState) {
  state = updater(getSnapshot());
  save(state);
  listeners.forEach((l) => l());
}

let logCounter = 0;
function withLog(s: AppState, kind: LogEntry["kind"], text: string): AppState {
  const entry: LogEntry = {
    id: `${Date.now()}-${logCounter++}`,
    time: new Date().toISOString(),
    kind,
    text,
  };
  return { ...s, log: [...s.log, entry].slice(-MAX_LOG_ENTRIES) };
}

export type StartState = "T1" | "T2" | "T3" | "T4";

export const actions = {
  // ---------- Pantry (F2, I2, I5) ----------

  /** Adds an ingredient. Never creates a duplicate: returns "exists" if it is already there. */
  addToPantry(ingredientId: string): "added" | "exists" {
    if (isInPantry(getSnapshot(), ingredientId)) return "exists";
    update((s) =>
      withLog(
        { ...s, pantry: [...s.pantry, { ingredientId, starred: false, addedToday: true }] },
        "action",
        `Added ${ingredientName(ingredientId)} to pantry`,
      ),
    );
    return "added";
  },

  markBoughtAgain(ingredientId: string) {
    update((s) =>
      withLog(
        {
          ...s,
          pantry: s.pantry.map((p) => (p.ingredientId === ingredientId ? { ...p, addedToday: true } : p)),
        },
        "action",
        `Marked ${ingredientName(ingredientId)} as bought again`,
      ),
    );
  },

  setStar(ingredientId: string, starred: boolean) {
    update((s) =>
      withLog(
        {
          ...s,
          pantry: s.pantry.map((p) => (p.ingredientId === ingredientId ? { ...p, starred } : p)),
        },
        "action",
        `${starred ? "Starred" : "Unstarred"} ${ingredientName(ingredientId)}`,
      ),
    );
  },

  toggleStar(ingredientId: string): boolean {
    const item = getSnapshot().pantry.find((p) => p.ingredientId === ingredientId);
    const starred = !item?.starred;
    actions.setStar(ingredientId, starred);
    return starred;
  },

  removeFromPantry(ingredientId: string) {
    update((s) =>
      withLog(
        { ...s, pantry: s.pantry.filter((p) => p.ingredientId !== ingredientId) },
        "action",
        `Removed ${ingredientName(ingredientId)} from pantry`,
      ),
    );
  },

  // ---------- Tonight (F3) ----------

  setTonight(choices: Partial<TonightChoices>) {
    update((s) => ({ ...s, tonight: { ...s.tonight, ...choices } }));
  },

  toggleTonightMember(memberId: string) {
    update((s) => {
      const ids = s.tonight.memberIds;
      const memberIds = ids.includes(memberId) ? ids.filter((id) => id !== memberId) : [...ids, memberId];
      return { ...s, tonight: { ...s.tonight, memberIds } };
    });
  },

  // ---------- Swaps (F5, F6, I3) ----------

  setSwap(dishId: string, ingredientId: string, substituteId: string) {
    update((s) =>
      withLog(
        { ...s, swaps: { ...s.swaps, [dishId]: { ...s.swaps[dishId], [ingredientId]: substituteId } } },
        "action",
        `Swapped ${ingredientName(ingredientId)} → ${ingredientName(substituteId)} (${getDish(dishId)?.name})`,
      ),
    );
  },

  undoSwap(dishId: string, ingredientId: string) {
    update((s) => {
      const dishSwaps = { ...s.swaps[dishId] };
      delete dishSwaps[ingredientId];
      return withLog(
        { ...s, swaps: { ...s.swaps, [dishId]: dishSwaps } },
        "action",
        `Undid swap of ${ingredientName(ingredientId)} (${getDish(dishId)?.name})`,
      );
    });
  },

  // ---------- Shopping list (F8) ----------

  /** Adds the dish's still-missing items to the list (no duplicates). Returns the names added. */
  addMissingToList(dishId: string): string[] {
    const dish = getDish(dishId);
    if (!dish) return [];
    const s0 = getSnapshot();
    const toAdd = missingIngredientIds(s0, dish).filter(
      (id) => !s0.shoppingList.some((item) => item.ingredientId === id && item.dishId === dishId),
    );
    if (toAdd.length === 0) return [];
    const names = toAdd.map(ingredientName);
    update((s) =>
      withLog(
        {
          ...s,
          shoppingList: [
            ...s.shoppingList,
            ...toAdd.map((id) => ({
              id: `${dishId}-${id}`,
              name: ingredientName(id),
              ingredientId: id,
              dishId,
              checked: false,
            })),
          ],
        },
        "action",
        `Added to list: ${names.join(", ")} (${dish.name})`,
      ),
    );
    return names;
  },

  toggleListItem(itemId: string) {
    update((s) => ({
      ...s,
      shoppingList: s.shoppingList.map((i) => (i.id === itemId ? { ...i, checked: !i.checked } : i)),
    }));
  },

  removeListItem(itemId: string) {
    update((s) => ({ ...s, shoppingList: s.shoppingList.filter((i) => i.id !== itemId) }));
  },

  // ---------- Household (F7, I1) ----------

  setMemberDislikes(memberId: string, dislikes: string[]) {
    update((s) => {
      const member = s.household.members.find((m) => m.id === memberId);
      return withLog(
        {
          ...s,
          household: {
            ...s.household,
            members: s.household.members.map((m) => (m.id === memberId ? { ...m, dislikes } : m)),
          },
        },
        "action",
        `Saved dislikes for ${member?.name}: ${dislikes.join(", ") || "none"}`,
      );
    });
  },

  saveKitchen(equipment: Record<Equipment, boolean>, basics: Record<Basic, boolean>) {
    update((s) =>
      withLog({ ...s, household: { ...s.household, equipment, basics } }, "action", "Saved kitchen settings"),
    );
  },

  // ---------- Event log (facilitator) ----------

  logEvent(kind: LogEntry["kind"], text: string) {
    update((s) => withLog(s, kind, text));
  },

  clearLog() {
    update((s) => ({ ...s, log: [] }));
  },

  // ---------- Reset and start states (facilitator) ----------

  /** Restores the seed data (and clears the log). */
  reset() {
    update(() => withLog(createSeedState(), "action", "Reset everything"));
  },

  /**
   * Sets the state each task expects. T1, T2, T4: seed data. T3: seed data plus chicken.
   * Keeps the event log so the facilitator can review the whole session.
   */
  loadStartState(task: StartState) {
    update((s) => {
      const seed = { ...createSeedState(), log: s.log };
      if (task === "T3") {
        seed.pantry.push({ ingredientId: "chicken", starred: false, addedToday: true });
      }
      return withLog(seed, "action", `Loaded start state for ${task}`);
    });
  },
};

export type Actions = typeof actions;
