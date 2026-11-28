import type { AppState, Household, PantryItem, ShoppingItem } from "./types";

// Seed data from CLAUDE.md. Designed for the four test tasks – check them before changing.

const SEED_PANTRY_IDS = [
  "eggs",
  "fresh-tomatoes",
  "green-pepper",
  "onion",
  "yoghurt",
  "potatoes",
  "courgette",
  "rice",
  "pasta",
  "red-lentils",
  "white-cheese",
  "pepper-paste",
  "chilli-flakes",
  "minced-meat", // in the Freezer category
  "dried-beans",
];
// Chicken and bread are deliberately NOT in the pantry.

function seedPantry(): PantryItem[] {
  return SEED_PANTRY_IDS.map((ingredientId) => ({
    ingredientId,
    starred: false, // no item starred at the start
    addedToday: false,
  }));
}

function seedHousehold(): Household {
  return {
    members: [
      { id: "me", name: "Me", role: "you", dislikes: [] },
      { id: "ahmet", name: "Ahmet", role: "partner", dislikes: [] },
      { id: "ayse", name: "Ayşe", role: "daughter", dislikes: ["courgette"] },
      { id: "ali", name: "Ali", role: "son", dislikes: [] },
    ],
    equipment: { oven: true, stove: true, microwave: true },
    basics: { salt: true, oil: true, water: true },
  };
}

function seedShoppingList(): ShoppingItem[] {
  return [{ id: "seed-milk", name: "Milk", ingredientId: "milk", dishIds: [], checked: false }];
}

/** Returns a fresh copy of the seed state (never share object references). */
export function createSeedState(): AppState {
  const household = seedHousehold();
  return {
    version: 1,
    pantry: seedPantry(),
    household,
    shoppingList: seedShoppingList(),
    tonight: {
      memberIds: household.members.map((m) => m.id), // all four selected by default
      maxMinutes: null, // no time chip selected: all dishes, "Any time"
      noPrep: false,
    },
    swaps: {},
    log: [],
  };
}

/** Dislike suggestions offered in the member sheet (revision I1). */
export const DISLIKE_SUGGESTIONS = ["spicy", "courgette", "mushroom", "fish", "onion", "garlic"];
