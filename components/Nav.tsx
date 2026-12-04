"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "About" },
  { href: "/misc", label: "Misc" },
];

// Left column on desktop, a row on phones; a dot marks the current section (as on mitchellh.com).
export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-row md:flex-col gap-5 md:gap-0 text-sm">
      {items.map(({ href, label }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <div key={href} className="flex flex-col-reverse md:flex-row items-center md:py-1">
            <span
              aria-hidden="true"
              className="w-1 h-1 rounded-full mt-1 md:mt-0 md:mr-2 md:-ml-3"
              style={{ background: active ? "var(--color-accent)" : "transparent" }}
            />
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className="hover:opacity-60"
              style={{ color: active ? "var(--color-accent)" : "var(--color-ink)" }}
            >
              {label}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
