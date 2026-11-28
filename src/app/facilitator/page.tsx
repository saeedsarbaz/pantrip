"use client";

import { useRouter } from "next/navigation";
import { Screen } from "@/components/layout/Screen";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Button } from "@/components/ui/Button";
import { useUi } from "@/components/ui/UiProvider";
import { useStore } from "@/state/StoreProvider";
import type { StartState } from "@/state/store";

const TASKS: StartState[] = ["T1", "T2", "T3", "T4"];

// Facilitator tools – not linked anywhere in the UI. Basic version; event log comes in M5.
export default function FacilitatorPage() {
  const { reset, loadStartState } = useStore();
  const { showToast } = useUi();
  const router = useRouter();

  return (
    <Screen title="Facilitator">
      <PlaceholderNote screen="Facilitator tools" milestone="M5" />
      <Button
        variant="danger"
        onClick={() => {
          reset();
          showToast("Everything reset to seed data");
          router.push("/");
        }}
      >
        Reset everything
      </Button>
      {TASKS.map((task) => (
        <Button
          key={task}
          variant="secondary"
          onClick={() => {
            loadStartState(task);
            showToast(`Start state for ${task} loaded`);
            router.push("/");
          }}
        >
          Start state for {task}
        </Button>
      ))}
    </Screen>
  );
}
