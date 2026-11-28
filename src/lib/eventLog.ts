import { getDish } from "@/data/dishes";
import type { LogEntry } from "@/data/types";

// Helpers for the facilitator event log.

/** "/pantry" -> "F2 Pantry", "/dishes/menemen" -> "F5 Menemen". */
export function screenName(pathname: string): string {
  if (pathname === "/") return "F1 Home";
  if (pathname === "/pantry") return "F2 Pantry";
  if (pathname === "/tonight") return "F3 Tonight";
  if (pathname === "/dishes") return "F4 Dishes";
  if (pathname.startsWith("/dishes/")) return `F5 ${getDish(pathname.split("/")[2])?.name ?? "Dish"}`;
  if (pathname === "/household") return "F7 My household";
  if (pathname === "/list") return "F8 Shopping list";
  if (pathname === "/facilitator") return "Facilitator";
  return pathname;
}

export interface LogRow {
  entry: LogEntry;
  clock: string; // "19:02:13"
  elapsed: string; // "+01:23" since the last reset / start state
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `+${h}:${pad(m)}:${pad(s)}` : `+${pad(m)}:${pad(s)}`;
}

/** Adds the clock time and the time since the last "start" marker (or the first event). */
export function logRows(log: LogEntry[]): LogRow[] {
  let since = log.length > 0 ? Date.parse(log[0].time) : 0;
  return log.map((entry) => {
    const t = Date.parse(entry.time);
    if (entry.kind === "start") since = t;
    const d = new Date(t);
    return {
      entry,
      clock: `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,
      elapsed: formatElapsed(t - since),
    };
  });
}

/** Plain text for "Copy log": one line per event, tab-separated: time, +elapsed, screen, action. */
export function logAsText(log: LogEntry[]): string {
  const header = `Pantrip event log – copied ${new Date().toLocaleString("en-GB")}`;
  const lines = logRows(log).map(({ entry, clock, elapsed }) =>
    [clock, elapsed, entry.screen ?? "", entry.kind === "start" ? `=== ${entry.text} ===` : entry.text].join("\t"),
  );
  return [header, "time\tsince start\tscreen\taction", ...lines].join("\n");
}
