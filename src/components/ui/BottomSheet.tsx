"use client";

import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { actions } from "@/state/store";
import { useCloseWhenHidden } from "./useCloseWhenHidden";

interface BottomSheetProps {
  open: boolean;
  /** Backdrop, close button and Escape. Also called when the page is hidden, unless onHide is given. */
  onClose: () => void;
  /** Called when the page is hidden (navigated away) – should close without asking anything. */
  onHide?: () => void;
  title: ReactNode;
  children: ReactNode;
  /** Name written to the event log when the sheet opens, e.g. "Swap tomato paste". */
  logName: string;
  /** Optional sticky area at the bottom, e.g. a Save button. */
  footer?: ReactNode;
}

/** Sheet that slides up from the bottom over a dimmed background. Tap outside to close. */
export function BottomSheet({ open, onClose, onHide, title, logName, children, footer }: BottomSheetProps) {
  const titleId = useId();
  useCloseWhenHidden(open, onHide ?? onClose);

  useEffect(() => {
    if (open) actions.logEvent("visit", `Opened sheet: ${logName}`);
  }, [open, logName]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-[430px] flex-col justify-end">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="fade-in absolute inset-0 bg-black/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="sheet-in relative flex max-h-[85dvh] flex-col rounded-t-3xl bg-surface shadow-2xl"
      >
        <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-line" aria-hidden />
        <div className="flex items-start gap-2 px-5 pt-2">
          <h2 id={titleId} className="flex-1 py-2.5 text-lg font-semibold text-ink">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-canvas"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-4">{children}</div>
        {footer && (
          <div className="border-t border-line px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]">{footer}</div>
        )}
        {!footer && <div className="pb-[env(safe-area-inset-bottom)]" />}
      </div>
    </div>
  );
}
