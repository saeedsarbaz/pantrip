# Milestones

Work through the milestones in order. Read `CLAUDE.md` first; it is the source of truth for screens, seed data, revisions and test tasks. After each milestone: run `npm run lint` and `npm run build`, tick the items below, then stop and summarise. Do not commit.

## M0 – Project setup and app shell
- [x] Next.js (App Router, TypeScript, Tailwind, ESLint) project in the repository root, `src/` directory, `lucide-react` installed
- [x] Phone-width layout (max 430 px, centred), safe-area padding, web app manifest and icons for "Add to Home Screen" full-screen use
- [x] Shared UI components: header with optional back arrow and right action, bottom tab bar (Home, Pantry, List), button, card, chip, checkbox, bottom sheet, toast, "Under development" modal
- [x] Data model and seed data in `src/data/` (ingredients catalogue, pantry, household, dishes, shopping list) exactly as in `CLAUDE.md`
- [x] Global store (React context + `localStorage`, key `pantrip-state-v1`) with actions for all later milestones and a `reset()` to seed data
- [x] Placeholder pages for every route so navigation works

**Done when:** the app runs, all routes open, the tab bar works and state survives a reload.

## M1 – Home and Pantry (task T1; revisions I2, I5)
- [x] F1 Home: greeting, gear icon to F7, primary button to F3, "Use soon" card with starred items and empty state, reminder card (opens "Under development")
- [x] F2 Pantry: search, category chips, list with star toggle, "Added today" tag, "+ Add ingredient" flow from the catalogue, no quantities
- [x] I2: searching for or adding an existing item shows "Already in your pantry" + "Mark as bought again"; never a duplicate
- [x] Row sheet: "Mark as bought again", "Use first ★ on/off", "Remove from pantry"
- [x] I5: one star component used on F1 and F2; changes are reflected on both
- [x] Toasts for every change

**Done when:** T1 can be completed from a reset state, and adding an existing item (e.g. onion) never creates a duplicate.

## M2 – Tonight, Dishes and Dish detail (task T2)
- [x] F3 Tonight: member avatars toggle (all four selected by default), time chips, "No prep" checkbox, "Show dishes"; "+ Add" avatar opens "Under development"
- [x] F4 Dishes: summary line, dish cards with time, Ready / N missing, Everyone eats / <Name> won't eat, "Uses: … ★"; filtering and ordering rules from `CLAUDE.md`
- [x] F5 Dish detail: ingredient list with ticks and crosses, "See recipe" (Under development), "Add all missing to list (N)"
- [x] Missing items computed from the pantry plus "Always at home" basics

**Done when:** T2 can be completed, Stuffed courgette shows "Ayşe won't eat", and "No prep" hides Köfte with rice and Bean stew.

## M3 – Swap, Shopping list and Sharing (task T3; revisions I3, I4)
- [ ] F6 Swap sheet with substitutes from the pantry and "Keep as missing"
- [ ] I3: swapped row shows "Tomato paste → Fresh tomatoes" with a tick and "Undo swap"; missing counts update on F5 and on the F4 card
- [ ] "Add all missing to list (N)" adds only still-missing items, tagged with the dish name, without duplicates; toast with a "View list" link
- [ ] F8 Shopping list: checkboxes, dish names, "Order online" (Under development)
- [ ] I4: Share flow – what to send (only this dish's items / whole list) → to whom (household members) → simulated message preview → Send → toast

**Done when:** T3 can be completed from the T3 start state and only "Bread" is shared when "Only items for Chicken sauté" is chosen.

## M4 – My household (task T4; revision I1)
- [ ] F7 My household: member list with dislikes, kitchen equipment and "Always at home" checkboxes, Save with toast; "+ Add member" opens "Under development"
- [ ] I1: member sheet with removable dislike chips, "+ Add" with suggestions, Save; toast states the effect on suggestions
- [ ] Changes to dislikes, equipment and basics immediately affect F4 (e.g. unticking Oven hides oven dishes if any; adding "spicy" for Ahmet marks Spicy lentil soup "Ahmet won't eat")

**Done when:** T4 can be completed and the effect is visible on F4.

## M5 – Facilitator tools and robustness
- [ ] `/facilitator` page (not linked in the UI): Reset everything, start states for T1–T4, event log with timestamps and "Clear log"
- [ ] Every visible button or link responds (action or "Under development"); no dead taps, no console errors
- [ ] Empty states for an empty pantry, empty "Use soon", empty list and no matching dishes
- [ ] Accessibility basics: 44 px tap targets, sufficient contrast, labels on icon buttons

**Done when:** each task can be started from its start state, and a full run T1 → T4 works on a phone-sized viewport without errors.

## M6 – Deployment and report screenshots
- [ ] Production build passes; short `README.md` with how to run, deploy and use `/facilitator`
- [ ] Playwright script `scripts/screenshots.ts` (iPhone 13 viewport, device scale factor 2) that resets the state and saves a screenshot of every screen and sheet (F1–F8, F6 sheet, I1 member sheet, I2 "Already in your pantry", I4 share steps, "Under development" modal) to `screenshots/`
- [ ] Final check of all four tasks on the deployed URL

**Done when:** the app is live on Vercel and the screenshots for the report are generated.
