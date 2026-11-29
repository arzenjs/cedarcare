import Link from "next/link";
import { LogOut } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { logoutAction } from "@/app/staff/actions";
import PortalNav from "./PortalNav";

// The only navigation rendered inside the portal. The public navbar lives in the (site) layout.
export default function PortalShell({ user, children }) {
  const links = [
    { href: user.role === "admin" ? "/admin" : "/staff/dashboard", label: "Dashboard" },
    { href: "/staff/appointments", label: "Appointments" },
    { href: "/staff/appointments/history", label: "Appointment history" },
    ...(user.role === "admin" ? [{ href: "/admin/staff", label: "Staff" }] : []),
    { href: "/", label: "Website" },
  ];

  return (
    <div className="min-h-screen bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-cedar-dark text-white">
        <div className="page-width">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href={user.role === "admin" ? "/admin" : "/staff/dashboard"} aria-label="CedarCare admin home">
              <Logo light />
            </Link>
            <div className="flex items-center gap-3 text-sm">
              <span className="hidden text-white/80 sm:inline">
                {user.name} · {user.role === "admin" ? "Administrator" : "Staff"}
              </span>
              <form action={logoutAction}>
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-md border border-white/50 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                  <LogOut size={15} aria-hidden="true" />Sign out
                </button>
              </form>
            </div>
          </div>
          <PortalNav links={links} />
        </div>
      </header>

      <main id="main" className="page-width py-8">{children}</main>
    </div>
  );
}
