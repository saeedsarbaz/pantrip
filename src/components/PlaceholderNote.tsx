import { Construction } from "lucide-react";
import { Card } from "./ui/Card";

/** Temporary note on placeholder screens (removed as each milestone is built). */
export function PlaceholderNote({ screen, milestone }: { screen: string; milestone: string }) {
  return (
    <Card className="flex items-start gap-3 border-dashed bg-amber-50/60">
      <Construction aria-hidden className="mt-0.5 size-5 shrink-0 text-amber-700" />
      <p className="text-base text-muted">
        <span className="font-semibold text-ink">{screen}</span> – placeholder, built in {milestone}.
      </p>
    </Card>
  );
}
