"use client";

import Link from "next/link";
import { CircleCheck } from "lucide-react";

export interface ToastData {
  id: number;
  message: string;
  action?: { label: string; href: string };
}

/** Short feedback message shown above the tab bar for 2–3 seconds. */
export function Toast({ toast, onDismiss }: { toast: ToastData | null; onDismiss: () => void }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(88px+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-[430px] justify-center px-4"
    >
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="toast-in pointer-events-auto flex w-full items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-base text-white shadow-lg"
        >
          <CircleCheck aria-hidden className="size-5 shrink-0 text-brand-300" />
          <span className="flex-1">{toast.message}</span>
          {toast.action && (
            <Link
              href={toast.action.href}
              onClick={onDismiss}
              className="-my-2 flex min-h-11 items-center rounded-lg px-2 font-semibold text-brand-300 underline-offset-2 hover:underline"
            >
              {toast.action.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
