"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

// Lets a sheet react to the phone's back gesture / browser back button instead of the
// browser leaving the page. While the sheet is open, one extra history entry is pushed;
// going back removes that entry and calls `onBack`. If `onBack` returns false (e.g. to ask
// "Save changes?"), the entry is pushed again so the sheet stays guarded.

let handler: (() => boolean) | null = null;
let entryPushed = false;
let popsToIgnore = 0; // pops we caused ourselves with history.back()
let listening = false;

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("popstate", () => {
    if (popsToIgnore > 0) {
      popsToIgnore--;
      return;
    }
    if (!handler || !entryPushed) return;
    entryPushed = false; // the browser just removed our entry
    if (!handler()) {
      window.history.pushState({ pantripSheet: true }, "");
      entryPushed = true;
    }
  });
}

export function useBackGesture(active: boolean, onBack: () => boolean) {
  const onBackRef = useRef(onBack);
  useLayoutEffect(() => {
    onBackRef.current = onBack;
  });

  useEffect(() => {
    if (!active) return;
    listen();
    window.history.pushState({ pantripSheet: true }, "");
    entryPushed = true;
    handler = () => onBackRef.current();
    return () => {
      handler = null;
      // Closed with a button: remove our extra entry so the next back gesture leaves the page.
      if (entryPushed) {
        entryPushed = false;
        popsToIgnore++;
        window.history.back();
      }
    };
  }, [active]);
}
