import Link from "next/link";
import { doctors } from "@/data/doctors";
import { searchActiveAppointments } from "@/services/staffAppointments";
import AppointmentTable from "@/components/dashboard/AppointmentTable";
import AppointmentsTabs from "@/components/dashboard/AppointmentsTabs";
import Pagination from "@/components/dashboard/Pagination";

export const metadata = { title: "Appointments" };
export const dynamic = "force-dynamic";

const STATUS_OPTIONS = [
  ["", "Any active status"],
  ["scheduled", "Scheduled"],
  ["checked_in", "Checked in"],
  ["in_progress", "In progress"],
];

export default async function AppointmentsListPage({ searchParams }) {
  const sp = await searchParams;
  const one = (v) => (typeof v === "string" ? v : "");
  const filters = { q: one(sp.q), date: one(sp.date), doctor: one(sp.doctor), status: one(sp.status), page: one(sp.page) };
  const { items, total, page, pages } = await searchActiveAppointments(filters);

  const pageHref = (p) => {
    const qs = new URLSearchParams(Object.entries({ ...filters, page: p }).filter(([, v]) => v));
    return `/staff/appointments?${qs}`;
  };
  const filtered = [filters.q, filters.date, filters.doctor, filters.status].some(Boolean);

  return (
    <>
      <h1 className="text-4xl text-cedar-dark">Appointments</h1>
      <p className="mt-2 mb-5 max-w-2xl text-muted">
        Appointments still in the clinic workflow: scheduled, checked in and in progress. Completed, cancelled and
        no-show appointments move to appointment history automatically.
      </p>

      <AppointmentsTabs active="active" />

      {/* Plain GET form: filters live in the URL, so no client JavaScript is needed. */}
      <form method="get" className="mt-5 grid gap-4 rounded-lg border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="q" className="field-label">Search</label>
          <input id="q" name="q" defaultValue={filters.q} placeholder="Name, phone, email or CC-…" className="field-input" />
        </div>
        <div>
          <label htmlFor="date" className="field-label">Date</label>
          <input id="date" name="date" type="date" defaultValue={filters.date} className="field-input" />
        </div>
        <div>
          <label htmlFor="doctor" className="field-label">Doctor</label>
          <select id="doctor" name="doctor" defaultValue={filters.doctor} className="field-input">
            <option value="">All doctors</option>
            {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="field-label">Status</label>
          <select id="status" name="status" defaultValue={filters.status} className="field-input">
            {STATUS_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-primary">Apply</button>
          <Link href="/staff/appointments" className="btn btn-secondary">Reset</Link>
        </div>
      </form>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {total} active appointment{total === 1 ? "" : "s"}{filtered ? " match your filters" : ""}
      </p>
      <div className="mt-3">
        {items.length === 0
          ? <p className="rounded-lg border border-line bg-white p-8 text-center text-muted">No active appointments found. Try changing or resetting the filters, or check appointment history.</p>
          : <AppointmentTable items={items} />}
      </div>

      <Pagination page={page} pages={pages} hrefFor={pageHref} />
    </>
  );
}
