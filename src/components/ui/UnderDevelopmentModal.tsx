"use client";

import { Construction } from "lucide-react";
import { Button } from "./Button";
import { Modal } from "./Modal";

/** Shared modal for every button that is not part of the four test tasks. Open it with useUi().showUnderDevelopment(). */
export function UnderDevelopmentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Under development"
      icon={
        <span className="flex size-14 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <Construction aria-hidden className="size-7" />
        </span>
      }
      actions={<Button onClick={onClose}>OK</Button>}
    >
      This part of Pantrip is not ready yet.
    </Modal>
  );
}
