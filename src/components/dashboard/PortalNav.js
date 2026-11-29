"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Only the active-link styling needs the pathname, so this is the one client piece of the shell.
export default function PortalNav({ links }) {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return false;
    if (pathname === href) return true;
    // "/admin" must not light up on "/admin/staff".
    if (href === "/admin") return false;
    return pathname.startsWith(`${href}/`);
  };

  return (
    <nav aria-label="Admin" className="-mx-1 flex gap-1 overflow-x-auto pb-1">
      {links.map((l) => {
        const active = isActive(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-t-md px-3 py-2 text-sm font-medium transition-colors ${
              active ? "bg-paper text-cedar-dark" : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
