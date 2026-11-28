"use client";

import { useRef } from "react";

/**
 * Hidden facilitator access: returns a click handler that calls `onTrigger` after `count`
 * taps within `windowMs`. Single and double taps do nothing, and nothing is shown.
 */
export function useSecretTaps(onTrigger: () => void, count = 5, windowMs = 2000) {
  const taps = useRef<number[]>([]);

  return () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < windowMs), now];
    if (taps.current.length >= count) {
      taps.current = [];
      onTrigger();
    }
  };
}
