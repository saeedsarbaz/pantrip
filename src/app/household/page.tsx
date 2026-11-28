"use client";

import { Screen } from "@/components/layout/Screen";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/state/StoreProvider";

// F7 My household – placeholder (M4)
export default function HouseholdPage() {
  const { state } = useStore();
  return (
    <Screen title="My household" backHref="/">
      <PlaceholderNote screen="F7 My household" milestone="M4" />
      <Card className="p-2">
        <ul className="divide-y divide-line">
          {state.household.members.map((m) => (
            <li key={m.id} className="px-3 py-3">
              <span className="font-semibold">{m.name}</span>
              {m.dislikes.length > 0 && (
                <span className="text-muted"> – won&apos;t eat: {m.dislikes.join(", ")}</span>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </Screen>
  );
}
