"use client";

import { useState } from "react";
import { Send, ShoppingBag } from "lucide-react";
import { Screen } from "@/components/layout/Screen";
import { ShareSheet } from "@/components/list/ShareSheet";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { useUi } from "@/components/ui/UiProvider";
import { itemDishNames } from "@/lib/share";
import { useStore } from "@/state/StoreProvider";

// F8 Shopping list (task T3; revision I4)
export default function ListPage() {
  const { state, toggleListItem } = useStore();
  const { showToast, showUnderDevelopment } = useUi();
  const [shareOpen, setShareOpen] = useState(false);

  const list = state.shoppingList;
  const toBuy = list.filter((i) => !i.checked).length;

  return (
    <Screen title="Shopping list" tabBar>
      {list.length === 0 ? (
        <Card className="py-8 text-center text-muted">
          Your shopping list is empty. Missing ingredients from a dish can be added on the dish screen.
        </Card>
      ) : (
        <Card className="px-4 py-2">
          <ul className="divide-y divide-line">
            {list.map((item) => (
              <li key={item.id}>
                <Checkbox
                  checked={item.checked}
                  // Ticking only marks the item as bought on the list; it does not change the pantry.
                  onChange={() => {
                    const checked = toggleListItem(item.id);
                    showToast(checked ? `${item.name} ticked as bought` : `${item.name} unticked`);
                  }}
                  label={item.name}
                  description={item.dishIds.length > 0 ? itemDishNames(item) : undefined}
                  strikeWhenChecked
                />
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="flex flex-col gap-3">
        <div>
          <h2 className="text-lg font-semibold">Share the list</h2>
          <p className="text-base text-muted">
            {toBuy > 0 ? "Send items to someone in your household." : "Nothing left to buy right now."}
          </p>
        </div>
        <Button onClick={() => setShareOpen(true)} disabled={toBuy === 0} icon={<Send aria-hidden className="size-5" />}>
          Share…
        </Button>
      </Card>

      <Button variant="secondary" onClick={() => showUnderDevelopment("Order online")} icon={<ShoppingBag aria-hidden className="size-5" />}>
        Order online
      </Button>

      <ShareSheet open={shareOpen} onClose={() => setShareOpen(false)} />
    </Screen>
  );
}
