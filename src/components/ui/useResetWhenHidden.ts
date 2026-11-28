"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Runs `reset` when the page is hidden after navigating away (Next.js keeps pages alive
 * with React <Activity>). Use it for temporary UI state such as a search text, so the
 * screen starts clean when the participant comes back.
 */
export function useResetWhenHidden(reset: () => void) {
  const resetRef = useRef(reset);
  useLayoutEffect(() => {
    resetRef.current = reset;
  });
  useLayoutEffect(() => () => resetRef.current(), []);
}
