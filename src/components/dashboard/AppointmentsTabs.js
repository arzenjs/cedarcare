import Link from "next/link";

const TABS = [
  { key: "active", href: "/staff/appointments", label: "Active appointments" },
  { key: "history", href: "/staff/appointments/history", label: "Appointment history" },
];

export default function AppointmentsTabs({ active }) {
  return (
    <nav aria-label="Appointment views" className="flex gap-1 border-b border-line">
      {TABS.map((t) => (
        <Link
          key={t.key}
          href={t.href}
          aria-current={t.key === active ? "page" : undefined}
          className={`-mb-px border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
            t.key === active ? "border-cedar text-cedar-dark" : "border-transparent text-muted hover:text-cedar"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
