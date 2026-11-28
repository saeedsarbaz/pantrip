# Design decisions

Decisions in the prototype that go beyond or differ from `CLAUDE.md`, grouped by screen, each with the reason.
Updated at the end of every milestone. "(M1)" etc. marks the milestone in which a decision was made.

## Whole app
- **Saved progress is loaded before anything is shown** (M0). The app never flashes the seed data for a moment before the participant's saved state appears.
- **Sheets, dialogs and the Pantry search reset when the participant leaves a screen** (M0, M1). Next.js keeps visited screens alive in the background, so without this a sheet or search could still be open when the participant comes back.
- **Toasts and the "Under development" dialog are not saved** (M0). They are feedback rather than data, so they live outside the saved app state.
- **Back arrows always go to the same parent screen** (M0): Dish detail → Dishes → Tonight → Home, and My household → Home. This keeps behaviour predictable however the participant got to the screen.

## Seed data
- **Oil and salt added to Menemen and Potato omelette, oil to Chicken sauté; Stuffed courgette needs the oven, all other dishes the stove** (M1, also in `CLAUDE.md`). Without this, the "Always at home" and kitchen equipment settings on F7 would have no visible effect on the dish list. None of the four tasks changes.
- **Ingredient catalogue of 40 items in six categories** (M0). Milk is included so the seed shopping list item has a matching ingredient.

## F1 Home
- **Visible "Household" label next to the gear icon; both form one button** (M2). In the cognitive walkthrough, one participant first looked for the household settings elsewhere.
- **Each "Use soon" item has the star toggle, so it can be unstarred on Home** (M1). This makes the "use first" star behave the same on F1 and F2 (I5).
- **"Use soon" is sorted alphabetically** (M1). The order stays stable whatever order items were starred in.

## F2 Pantry
- **"+ Add ingredient" sits in the header, not below the list** (M1). With 15 or more items, a button below the list would be off screen.
- **The pantry list is alphabetical; a newly added item is outlined and scrolled into view** (M1). The participant can see straight away where the new item went.
- **Search covers all categories, and the category chips are hidden while searching** (M1). A forgotten category filter can't hide the item being searched for.
- **Search results come in two groups, "In your pantry" and "Not in your pantry yet" (with Add buttons). Items already in the pantry are never offered for adding** (M1). This makes duplicates impossible (I2).
- **Only one "Already in your pantry" card per search: the exact name, or the only item containing the typed text** (M1). Broad searches such as "pe" would otherwise show many highlighted cards.
- **Picking an item that is already in the pantry from the "+ Add ingredient" sheet closes the sheet and highlights the existing item with "Already in your pantry"** (M1). The I2 feedback is then the same as for searching.
- **Custom ingredients: when the typed text is not exactly a known ingredient, "Add '<text>'" adds it in an "Other" category; pressing Enter does the same** (M2). Participants may type names such as "chicken breast" that are not in the catalogue.
- **Suggestions also match on word beginnings, so "chicken breast" suggests Chicken and "tomato" suggests Fresh tomatoes** (M2). Participants still see the closest known ingredient.
- **Names are compared ignoring letter case and extra spaces, so "Chicken Breast" finds the existing "Chicken breast"** (M2). The no-duplicate rule (I2) also covers custom items.
- **The "Other" category chip only appears once the pantry has custom items** (M2). The chip row matches the paper prototype until it is needed.
- **Tapping a row opens its sheet; choosing an action closes the sheet and shows a toast** (M1). Each action gives one clear result.

## F3 Tonight
- **No time chip is selected at the start, which shows all dishes ("Any time"). Tapping the selected chip again unselects it** (M2, also in `CLAUDE.md`). In T2, participants have to choose "< 30 min" themselves.
- **All four household members are selected at the start** (M2). This matches the T2 scenario and the paper prototype.
- **"Show dishes" is disabled when nobody is selected, with the message "Select at least one person"** (M2). An empty selection cannot give meaningful suggestions.
- **Selecting people, a time or "No prep" shows no toast** (M2). The change is visible immediately on the button itself, and toasts on every tap would be noise. This is an exception to "every action that changes data shows a toast".
- **Choices are saved, so they survive going back from F4 and reloading the page** (M2). Participants don't lose their selection when they go back to change one thing.
- **The heading "How much time do you have?" is added above the time chips** (M2). The chips needed a label.

## F4 Dishes
- **The summary line is a link to F3 with a "Change" label** (M2). Participants can adjust their choices directly from the result.
- **Dishes in the same group with the same number of missing items are ordered by cooking time, quickest first** (M2). `CLAUDE.md` does not define a tie-break, and quicker dishes suit a weeknight dinner.
- **Several dislikes are combined, e.g. "Ayşe and Ahmet won't eat"** (M2). A dish card then needs only one red label.
- **Dishes that need thawing or soaking show "Needs prep" when "No prep" is not ticked** (M2). This explains what the "No prep" option hides.
- **Dishes needing kitchen equipment that is unticked on F7 are hidden** (M2, also in `CLAUDE.md`). This follows the M4 requirement in `MILESTONES.md`.
- **"Uses: … ★" also counts an ingredient used through a swap** (M2). The star means the same thing everywhere (I5).
- **If no dish matches, an empty state offers "Change choices"** (M2). The participant is never stuck on an empty screen.

## F5 Dish detail
- **The same Ready / missing / won't eat labels and "Uses: … ★" as on F4 are shown under the dish name** (M2). The participant can confirm that the opened dish is the one they chose.
- **Basic ingredients (oil, salt) show a tick and "Always at home"** (M2). This explains why they never count as missing.
- **Dishes that need thawing or soaking show what is needed, e.g. "Mince is frozen and needs thawing"** (M2). This gives the reason behind "Needs prep".
- **"Add all missing to list (N)" and "See recipe" stay pinned at the bottom of the screen** (M2). The main action stays visible without scrolling.
- **"Add all missing to list" is hidden when nothing is missing. After adding, it changes to "Missing items are on your list – View list"** (M2). This shows the result and prevents adding twice.
- **Until the swap sheet is built in M3, the "Swap" link opens "Under development"** (M2, temporary).

## Facilitator tools
- **"Reset everything" clears the event log; the T1–T4 start states keep it** (M0). The facilitator can still review the whole session after moving to the next task.
