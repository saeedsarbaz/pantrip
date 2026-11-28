import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

interface HeaderProps {
  title?: ReactNode;
  /** Where the back arrow goes. No back arrow when omitted (top-level screens). */
  backHref?: string;
  /** Optional action on the right, e.g. the gear icon on Home. */
  right?: ReactNode;
}

export function Header({ title, backHref, right }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="flex min-h-14 items-center gap-1 px-2">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Back"
            className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-black/5"
          >
            <ArrowLeft aria-hidden className="size-6" />
          </Link>
        ) : (
          <span className="w-2" aria-hidden />
        )}
        <h1 className="min-w-0 flex-1 truncate text-xl font-semibold text-ink">{title}</h1>
        {right && <div className="flex shrink-0 items-center">{right}</div>}
      </div>
    </header>
  );
}
