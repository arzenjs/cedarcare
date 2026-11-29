import Link from "next/link";
import { dashboardCounts, todaysAppointments } from "@/services/staffAppointments";
import AppointmentTable from "@/components/dashboard/AppointmentTable";

export const metadata = { title: "Staff dashboard" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [counts, today] = await Promise.all([dashboardCounts(), todaysAppointments()]);

  const stats = [
    ["Today", counts.today, "Not cancelled"],
    ["Upcoming", counts.upcoming, "Scheduled from now"],
    ["Checked in", counts.checkedIn, "Waiting to be seen"],
    ["In progress", counts.inProgress, "With a doctor"],
    ["Completed today", counts.completedToday, ""],
    ["Cancelled today", counts.cancelledToday, ""],
  ];

  return (
    <>
      <h1 className="text-4xl text-cedar-dark">Dashboard</h1>

      <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map(([label, value, hint]) => (
          <div key={label} className="rounded-lg border border-line bg-white p-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 font-display text-4xl text-cedar-dark">{value}</dd>
            {hint && <p className="text-xs text-muted">{hint}</p>}
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl text-cedar-dark">Today&apos;s active appointments</h2>
        <div className="flex gap-4 text-sm font-semibold">
          <Link href="/staff/appointments" className="text-cedar underline underline-offset-4">All appointments</Link>
          <Link href="/staff/appointments/history" className="text-cedar underline underline-offset-4">Appointment history</Link>
        </div>
      </div>
      <div className="mt-4">
        {today.length === 0
          ? <p className="rounded-lg border border-line bg-white p-6 text-muted">No active appointments today.</p>
          : <AppointmentTable items={today} />}
      </div>
    </>
  );
}
