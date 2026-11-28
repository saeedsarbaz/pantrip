"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { screenName } from "@/lib/eventLog";
import { actions, setCurrentScreen } from "@/state/store";

/** Logs every screen visit for the facilitator (the facilitator page itself is not logged). */
export function ScreenTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const name = screenName(pathname);
    setCurrentScreen(name);
    if (pathname !== "/facilitator") actions.logEvent("visit", `Opened ${name}`);
  }, [pathname]);

  return null;
}
