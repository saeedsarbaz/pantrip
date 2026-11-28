"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClipboardCopy, Flag, House, RotateCcw, Trash2 } from "lucide-react";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { useUi } from "@/components/ui/UiProvider";
import { logAsText, logRows } from "@/lib/eventLog";
import { useStore } from "@/state/StoreProvider";
import type { StartState } from "@/state/store";

const TASKS: { task: StartState; note: string }[] = [
  { task: "T1", note: "Seed data" },
  { task: "T2", note: "Seed data" },
  { task: "T3", note: "Seed data + chicken" },
  { task: "T4", note: "Seed data" },
];

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers without the async clipboard API (e.g. plain http on a phone).
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

// Facilitator tools – not linked anywhere in the app. Open /facilitator directly.
export default function FacilitatorPage() {
  const { state, reset, loadStartState, clearLog } = useStore();
  const { showToast } = useUi();
  const router = useRouter();
  const [confirm, setConfirm] = useState<"reset" | "clear" | null>(null);
  const [manualCopy, setManualCopy] = useState<string | null>(null);

  // replace() instead of push(): the facilitator page is removed from the browser history,
  // so a participant's back gesture on Home can never return to it.
  const toApp = (message?: string) => {
    if (message) showToast(message);
    router.replace("/");
  };

  const rows = logRows(state.log);

  const copyLog = async () => {
    const text = logAsText(state.log);
    if (await copyText(text)) {
      setManualCopy(null);
      showToast(`Log copied (${state.log.length} events)`);
    } else {
      setManualCopy(text);
      showToast("Could not copy automatically – select the text below");
    }
  };

  return (
    <Screen title="Facilitator">
      <p className="text-sm text-muted">
        Not linked in the app. Every button below returns to Home and removes this page from the back history.
      </p>

      <Card className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Session</h2>
        <Button variant="danger" onClick={() => setConfirm("reset")} icon={<RotateCcw aria-hidden className="size-5" />}>
          Reset everything
        </Button>
        {TASKS.map(({ task, note }) => (
          <Button
            key={task}
            variant="secondary"
            className="justify-start"
            onClick={() => {
              loadStartState(task);
              toApp(`Start state for ${task} loaded`);
            }}
            icon={<Flag aria-hidden className="size-5" />}
          >
            Start state for {task}
            <span className="ml-auto text-sm font-normal text-muted">{note}</span>
          </Button>
        ))}
        <Button variant="ghost" onClick={() => toApp()} icon={<House aria-hidden className="size-5" />}>
          Back to the app without changes
        </Button>
      </Card>

      <Card className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Event log</h2>
          <span className="text-sm text-muted">{state.log.length} events</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={copyLog} disabled={state.log.length === 0} icon={<ClipboardCopy aria-hidden className="size-5" />}>
            Copy log
          </Button>
          <Button
            variant="secondary"
            onClick={() => setConfirm("clear")}
            disabled={state.log.length === 0}
            icon={<Trash2 aria-hidden className="size-5" />}
          >
            Clear log
          </Button>
        </div>

        {manualCopy && (
          <textarea
            readOnly
            name="event-log"
            value={manualCopy}
            aria-label="Event log as text"
            className="h-40 w-full rounded-xl border border-line p-2 font-mono text-xs"
            onFocus={(e) => e.target.select()}
          />
        )}

        {rows.length === 0 ? (
          <p className="py-4 text-center text-muted">No events since the last reset.</p>
        ) : (
          <ol className="flex flex-col divide-y divide-line text-sm">
            {rows.map(({ entry, clock, elapsed }) => (
              <li
                key={entry.id}
                className={`grid grid-cols-[4.5rem_1fr] gap-x-2 py-1.5 ${
                  entry.kind === "start" ? "-mx-2 rounded-lg bg-brand-50 px-2 font-semibold" : ""
                }`}
              >
                <span className="font-mono tabular-nums">
                  {elapsed}
                  <span className="block text-xs font-normal text-muted">{clock}</span>
                </span>
                <span>
                  <span className={entry.kind === "visit" ? "text-muted" : "text-ink"}>{entry.text}</span>
                  {entry.screen && <span className="block text-xs font-normal text-muted">{entry.screen}</span>}
                </span>
              </li>
            ))}
          </ol>
        )}
      </Card>

      <Modal
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        title={confirm === "reset" ? "Reset everything?" : "Clear the event log?"}
        actions={
          <>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm === "reset") {
                  reset();
                  setConfirm(null);
                  toApp("Everything reset to seed data");
                } else {
                  clearLog();
                  setConfirm(null);
                  showToast("Event log cleared");
                }
              }}
            >
              {confirm === "reset" ? "Reset everything" : "Clear log"}
            </Button>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
          </>
        }
      >
        {confirm === "reset"
          ? "Pantry, household, list, swaps and the event log go back to the seed data. Copy the log first if you need it."
          : "All events are removed. Copy the log first if you need it."}
      </Modal>
    </Screen>
  );
}
