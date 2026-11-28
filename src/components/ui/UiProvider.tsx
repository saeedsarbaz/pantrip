"use client";

// UI feedback that is not app data (and so is not persisted): toasts and the
// shared "Under development" modal.

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Toast, type ToastData } from "./Toast";
import { UnderDevelopmentModal } from "./UnderDevelopmentModal";

const TOAST_MS = 2800;

interface UiValue {
  /** Shows a short toast, e.g. showToast("Chicken added to your pantry"). */
  showToast: (message: string, action?: ToastData["action"]) => void;
  /** Opens the shared "Under development" modal. */
  showUnderDevelopment: () => void;
}

const UiContext = createContext<UiValue | null>(null);

export function UiProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastData | null>(null);
  const [underDevOpen, setUnderDevOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showToast = useCallback((message: string, action?: ToastData["action"]) => {
    clearTimeout(timer.current);
    setToast({ id: Date.now(), message, action });
    timer.current = setTimeout(() => setToast(null), TOAST_MS);
  }, []);

  const showUnderDevelopment = useCallback(() => setUnderDevOpen(true), []);

  return (
    <UiContext.Provider value={{ showToast, showUnderDevelopment }}>
      {children}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
      <UnderDevelopmentModal open={underDevOpen} onClose={() => setUnderDevOpen(false)} />
    </UiContext.Provider>
  );
}

export function useUi(): UiValue {
  const value = useContext(UiContext);
  if (!value) throw new Error("useUi must be used inside <UiProvider>");
  return value;
}
