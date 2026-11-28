"use client";

import { useId, type ReactNode } from "react";
import { useCloseWhenHidden } from "./useCloseWhenHidden";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  actions: ReactNode;
}

/** Small centred dialog. */
export function Modal({ open, onClose, title, icon, children, actions }: ModalProps) {
  const titleId = useId();
  useCloseWhenHidden(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-[430px] items-center justify-center px-6">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="fade-in absolute inset-0 bg-black/40"
      />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="fade-in relative w-full rounded-3xl bg-surface p-6 text-center shadow-2xl"
      >
        {icon && <div className="mb-3 flex justify-center">{icon}</div>}
        <h2 id={titleId} className="text-lg font-semibold text-ink">
          {title}
        </h2>
        <div className="mt-2 text-base text-muted">{children}</div>
        <div className="mt-6 flex flex-col gap-2">{actions}</div>
      </div>
    </div>
  );
}
