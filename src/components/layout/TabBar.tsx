"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, ListChecks, Refrigerator } from "lucide-react";

const TABS = [
  { href: "/", label: "Home", Icon: House },
  { href: "/pantry", label: "Pantry", Icon: Refrigerator },
  { href: "/list", label: "List", Icon: ListChecks },
] as const;

/** Bottom tab bar on top-level screens (Home, Pantry, List). */
export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[430px] border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="flex">
        {TABS.map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-sm font-medium ${
                  active ? "text-brand-700" : "text-muted hover:text-ink"
                }`}
              >
                <Icon aria-hidden className="size-6" strokeWidth={active ? 2.5 : 2} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
