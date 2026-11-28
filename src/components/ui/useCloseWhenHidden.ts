"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Next.js (with cacheComponents) keeps pages alive but hidden after navigating away,
 * using React <Activity>. Without this hook, a sheet left open would still be open when
 * the user comes back. The cleanup runs when the component is hidden, so we close it.
 */
export function useCloseWhenHidden(open: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useLayoutEffect(() => {
    onCloseRef.current = onClose;
  });
  useLayoutEffect(() => {
    if (!open) return;
    return () => onCloseRef.current();
  }, [open]);
}
