"use client";

import { RefreshCw, Trash2 } from "lucide-react";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { StarIcon } from "@/components/ui/Star";
import { ingredientName } from "@/data/ingredients";
import type { PantryItem } from "@/data/types";
import { AddedTodayTag } from "./PantryRow";
import { usePantryActions } from "./usePantryActions";

/** I2: sheet opened by tapping a pantry row. */
export function PantryItemSheet({ item, onClose }: { item: PantryItem | null; onClose: () => void }) {
  const pantry = usePantryActions();
  const id = item?.ingredientId ?? "";

  const run = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <BottomSheet
      open={item !== null}
      logName={`Pantry item ${ingredientName(id)}`}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          {ingredientName(id)}
          {item?.addedToday && <AddedTodayTag />}
        </span>
      }
    >
      <div className="flex flex-col gap-2 pt-2">
        <Button
          variant="secondary"
          onClick={() => run(() => pantry.markBoughtAgain(id))}
          icon={<RefreshCw aria-hidden className="size-5" />}
        >
          Mark as bought again
        </Button>
        <Button
          variant="secondary"
          onClick={() => run(() => pantry.toggleStar(id))}
          icon={<StarIcon filled={!item?.starred} className="size-5" />}
        >
          {item?.starred ? "Use first ★ off" : "Use first ★ on"}
        </Button>
        <Button
          variant="danger"
          onClick={() => run(() => pantry.remove(id))}
          icon={<Trash2 aria-hidden className="size-5" />}
        >
          Remove from pantry
        </Button>
      </div>
    </BottomSheet>
  );
}
