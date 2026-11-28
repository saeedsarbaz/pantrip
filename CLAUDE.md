# Pantrip – Clickable Mobile Prototype

## What this project is
Pantrip is a university HCI group project (BLG 551E, Part 2). We are building a **simple, clickable mobile web prototype** that will be used in **in-person usability tests**. Participants use it on one shared test phone while a facilitator times four tasks.

Pantrip helps people decide what to cook with what they already have at home and deal with missing ingredients. The design comes from a paper prototype (screens F1–F8) that was evaluated in a cognitive walkthrough; this prototype implements that design plus the revisions from the walkthrough.

This is a **prototype for testing, not a product**. Optimise for: the four test tasks working reliably end to end, realistic feedback when the user does something unexpected, and being easy to reset between participants.

## Tech stack and constraints
- Next.js (App Router) + TypeScript + Tailwind CSS. Icons: `lucide-react`.
- **No backend, no database, no authentication, no external APIs.** All data is hard-coded seed data in `src/data/`.
- App state lives in a single React context (`src/state/`) and is persisted to `localStorage` (key `pantrip-state-v1`) so a page reload does not lose progress. Every state change goes through this store.
- Mobile-first. Design for a 390×844 viewport; on wider screens, centre the app in a phone-width column (max 430 px). Respect safe areas. Add a web app manifest so the app can be added to the home screen and opened full screen.
- UI language: **English**.
- Deployed on Vercel from GitHub. `npm run build` and `npm run lint` must pass.
- Keep dependencies minimal. Do not add a component library.

## Working rules
- Work milestone by milestone as described in `MILESTONES.md`. At the end of each milestone: run `npm run lint` and `npm run build`, tick the completed items in `MILESTONES.md`, then **stop and summarise** what was done and anything that needs a decision.
- **Do not run `git commit` or `git push`.** The user commits manually.
- If something in this file is ambiguous, choose the simplest option that keeps the four test tasks working, and mention the choice in your summary.
- Keep code simple and readable; this prototype will be read by other group members.

## Visual style
Clean, calm and friendly; it should look like a real app, not a wireframe. Light background, one accent colour (a fresh green), rounded cards, clear hierarchy. Minimum tap target 44×44 px. Body text at least 16 px. Use icons with text labels, not icons alone. No dish photos are needed; use a simple coloured placeholder with an icon.

Feedback must always be visible: every action that changes data shows a short toast (2–3 s) describing what happened, e.g. "Chicken added to your pantry".

## Screens (from the paper prototype)
Bottom tab bar on top-level screens: **Home**, **Pantry**, **List**. Secondary screens have a back arrow in the header.

| ID | Route | Screen | Contents |
|---|---|---|---|
| F1 | `/` | Home | Greeting ("Good evening"), gear icon (→ F7), large primary button "What can I cook tonight?" (→ F3), "Use soon" card listing all starred pantry items (empty state: "Star items in your pantry to see them here"), a reminder card "Reminder set: 21:00 – take out mince", tab bar. |
| F2 | `/pantry` | Pantry | Search field ("Search ingredients…"), category chips (All, Veg, Meat, Dairy, Dry goods, Freezer), list of pantry items with a star toggle on each row, "+ Add ingredient" button, tab bar. No quantities anywhere. |
| F3 | `/tonight` | Tonight | "Who's eating?" with round member avatars that toggle on/off (selected = filled), "+ Add" avatar; time chips "15 min", "< 30 min", "60 min" (single choice); checkbox "No prep (no thawing or soaking)"; "Show dishes" button. |
| F4 | `/dishes` | Dishes | Summary line of the choices, e.g. "4 people · < 30 min · No prep". Dish cards: placeholder image, name, time, "Ready" (green) or "N missing" (amber), "Everyone eats" or "<Name> won't eat" (red), and "Uses: yoghurt ★" when the dish uses a starred item. |
| F5 | `/dishes/[id]` | Dish detail | Placeholder image, name, time and "4 servings"; ingredient list: available items with a tick, missing items with a cross and a "Swap" link when a substitute exists at home; buttons "See recipe" and "Add all missing to list (N)". |
| F6 | sheet on F5 | Swap | Bottom sheet "Swap tomato paste – you have:" listing substitutes from the pantry, plus "Keep as missing". |
| F7 | `/household` | My household | "Who lives here?" list of members with their dislikes in a short line under the name ("won't eat: courgette", or "No dislikes"); "+ Add member"; Kitchen equipment checkboxes (Oven, Stove, Microwave); "Always at home" checkboxes (Salt, Oil, Water). No page-level Save button: the checkboxes apply immediately, each with a toast that states the effect ("Oven unticked – dishes that need an oven are hidden"). Dislikes are edited in the member sheet (I1), which has its own Save; closing it with unsaved changes asks "Save changes?" (Save / Discard). |
| F8 | `/list` | Shopping list | Items with a checkbox and the dish they came from in small text, e.g. "Bread (Chicken sauté)"; share area; "Order online" button; tab bar. |

## Revisions from the cognitive walkthrough (must be implemented)
- **I1 – Household preferences (F7).** Tapping a member opens a bottom sheet with their name, their dislikes as removable chips ("spicy ×"), and "+ Add" (text field with suggestions: spicy, courgette, mushroom, fish, onion, garlic). "Save" closes the sheet and shows a toast that states the effect, e.g. "Saved. Spicy dishes will show 'Ahmet won't eat'." The dish list (F4) must reflect the change immediately.
- **I2 – Ingredient already in the pantry (F2).** When the user searches for or adds an ingredient that is already in the pantry, never create a duplicate. Show the existing item highlighted with the message "Already in your pantry" and a button "Mark as bought again" (sets an "Added today" tag). Tapping a pantry row opens a small sheet with "Mark as bought again", "Use first ★ on/off" and "Remove from pantry".
- **I3 – Result of a swap (F5, F4, F8).** After a swap, the ingredient row shows "Tomato paste → Fresh tomatoes" with a tick, the missing count on F5's button and on the F4 card updates (e.g. "2 missing" → "1 missing"), and only the still-missing items can be added to the list. A swap can be undone ("Undo swap").
- **I4 – Sharing the list (F8).** "Share…" first asks what to send: "Only items for <dish>" (when the list contains items from a dish) or "Whole list", then whom to send it to (household members). Then show a simulated messaging preview ("Sending to Ahmet via WhatsApp: Bread") with "Send". After sending, show a toast "Sent to Ahmet". Nothing is really sent.
- **I5 – Consistent star.** The same star icon and colour mean "use first" everywhere. The "Use soon" card on F1 lists exactly the starred pantry items; starring on F2 updates F1 and vice versa.

## Under development
Any button or link that is not part of the four tasks must still respond. It opens a small modal: "Under development – This part of Pantrip is not ready yet." with an "OK" button. Use one shared component. This applies to at least: "See recipe", "+ Add member", the "+ Add" avatar on F3, "Order online", and the reminder card.

## Seed data and starting state
The seed data is designed for the four test tasks. Do not change it without checking the tasks below.

**Household:** Me; Ahmet (partner, no dislikes); Ayşe (daughter, won't eat courgette); Ali (son, no dislikes). Kitchen: oven, stove and microwave available. Always at home: salt, oil, water.

**Pantry (no item starred at the start):** eggs, fresh tomatoes, green pepper, onion, yoghurt, potatoes, courgette, rice, pasta, red lentils, white cheese, pepper paste, chilli flakes, minced meat (Freezer), dried beans. **Chicken is not in the pantry and bread is not in the pantry.** Also provide a catalogue of about 40 common ingredients with categories for searching and adding.

**Shopping list:** Milk (no dish).

**Dishes** (time in minutes; "prep" = needs thawing or soaking; spicy dishes are tagged; every dish needs the stove except Stuffed courgette, which needs the oven; salt and oil are "Always at home" basics):

| Dish | Time | Ingredients | Notes |
|---|---|---|---|
| Menemen | 15 | eggs, fresh tomatoes, green pepper, onion, oil, salt | Ready, everyone eats |
| Chicken sauté | 25 | chicken, yoghurt, tomato paste, bread, onion, oil | Uses yoghurt; tomato paste can be swapped for fresh tomatoes or pepper paste |
| Stuffed courgette | 30 | courgette, rice, onion, fresh tomatoes | Ayşe won't eat; needs the oven |
| Spicy lentil soup | 30 | red lentils, onion, chilli flakes | Tagged spicy |
| Potato omelette | 20 | potatoes, eggs, onion, white cheese, oil, salt | Ready |
| Pasta with yoghurt | 20 | pasta, yoghurt, garlic | 1 missing (garlic); uses yoghurt |
| Köfte with rice | 40 | minced meat, onion, rice, bread | prep (mince is frozen) |
| Bean stew | 60 | dried beans, onion, pepper paste, rice | prep (soaking) |

**Rules:** a dish's time must be ≤ the chosen limit (15, 30 or 60). No time chip is selected by default; with no chip selected all dishes are shown and the F4 summary says "Any time". Tapping the selected chip again unselects it. Dishes that need equipment not ticked on F7 are hidden. "No prep" hides prep dishes. A dish shows "<Name> won't eat" when it contains (or is tagged with) a dislike of a member selected on F3; such dishes stay in the list but go to the bottom. Order: ready and everyone eats first, then by number of missing items, then dishes someone won't eat. Basic ingredients in "Always at home" never count as missing.

## The four test tasks (must work end to end)
| Task | Scenario on the card | Expected path | Success |
|---|---|---|---|
| T1 Update the pantry | "You bought chicken today. There is also an open yoghurt in the fridge that should be used first. Tell the app." | F1 → Pantry tab → search/add chicken → star yoghurt | Chicken is in the pantry, yoghurt is starred, F1 "Use soon" shows yoghurt |
| T2 Find a dish for tonight | "It is 7 pm. Your partner and two children are at home. Your daughter does not eat courgette, and the app already knows this. You have 30 minutes. Find a dish that everyone will eat and that needs nothing from the shop." | F1 → F3 (4 members, < 30 min) → F4 → open a "Ready / Everyone eats" dish | Such a dish is opened on F5 |
| T3 Deal with a missing ingredient | "You want to cook chicken sauté tonight, but it needs tomato paste, which you do not have. First try to manage with what is at home. Then send the remaining missing items to your partner." | F4 → F5 (Chicken sauté) → Swap → fresh tomatoes → "Add all missing to list (1)" → F8 → Share → Only items for Chicken sauté → Ahmet → Send | Bread is shared with Ahmet |
| T4 Set a household preference | "Your partner does not eat spicy food. Make sure the app knows this." | F1 → gear → F7 → Ahmet → add "spicy" → Save | "spicy" saved for Ahmet, toast shown, Spicy lentil soup shows "Ahmet won't eat" |

## Facilitator tools (hidden from participants)
A route `/facilitator` (not linked anywhere in the UI) with buttons. It can be opened by URL or, invisibly to participants, by tapping the "Good evening" title on Home five times within about two seconds (needed when the app runs full screen from the home screen):
- "Reset everything" – restores the seed data and returns to Home.
- "Start state for T1", "T2", "T3", "T4" – sets the state each task expects, so that a failed task does not affect the next one. T1–T2: seed data. T3: seed data plus chicken in the pantry. T4: seed data.
- A simple event log (timestamped list of screen visits and actions since the last reset) with a "Clear log" button, to help the facilitator check paths after a session.
