"use client";

import { Screen } from "@/components/layout/Screen";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { getDish } from "@/data/dishes";
import { useStore } from "@/state/StoreProvider";

// F8 Shopping list – placeholder (M3)
export default function ListPage() {
  const { state, toggleListItem } = useStore();
  return (
    <Screen title="Shopping list" tabBar>
      <PlaceholderNote screen="F8 Shopping list" milestone="M3" />
      <Card>
        {state.shoppingList.map((item) => (
          <Checkbox
            key={item.id}
            checked={item.checked}
            onChange={() => toggleListItem(item.id)}
            label={item.name}
            description={item.dishId ? getDish(item.dishId)?.name : undefined}
            strikeWhenChecked
          />
        ))}
      </Card>
    </Screen>
  );
}
