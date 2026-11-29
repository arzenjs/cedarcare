import Link from "next/link";
import { doctors } from "@/data/doctors";
import { searchAppointmentHistory } from "@/services/staffAppointments";
import AppointmentTable from "@/components/dashboard/AppointmentTable";
import AppointmentsTabs from "@/components/dashboard/AppointmentsTabs";
import Pagination from "@/components/dashboard/Pagination";

export const metadata = { title: "Appointment history" };
export const dynamic = "force-dynamic";

const STATUS_OPTIONS = [
  ["", "All finished statuses"],
  ["completed", "Completed"],
  ["cancelled", "Cancelled"],
  ["no_show", "No-show"],
];

export default async function AppointmentHistoryPage({ searchParams }) {
  const sp = await searchParams;
  const one = (v) => (typeof v === "string" ? v : "");
  const filters = { q: one(sp.q), from: one(sp.from), to: one(sp.to), doctor: one(sp.doctor), status: one(sp.status), page: one(sp.page) };
  const { items, total, page, pages } = await searchAppointmentHistory(filters);

  const pageHref = (p) => {
    const qs = new URLSearchParams(Object.entries({ ...filters, page: p }).filter(([, v]) => v));
    return `/staff/appointments/history?${qs}`;
  };
  const filtered = [filters.q, filters.from, filters.to, filters.doctor, filters.status].some(Boolean);

  return (
    <>
      <h1 className="text-4xl text-cedar-dark">Appointment history</h1>
      <p className="mt-2 mb-5 max-w-2xl text-muted">
        Completed, cancelled and no-show appointments. Records are kept permanently and are not part of the active
        workflow.
      </p>

      <AppointmentsTabs active="history" />

      <form method="get" className="mt-5 grid gap-4 rounded-lg border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <label htmlFor="q" className="field-label">Search</label>
          <input id="q" name="q" defaultValue={filters.q} placeholder="Reference, patient name, phone or email" className="field-input" />
        </div>
        <div>
          <label htmlFor="status" className="field-label">Status</label>
          <select id="status" name="status" defaultValue={filters.status} className="field-input">
            {STATUS_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="from" className="field-label">From date</label>
          <input id="from" name="from" type="date" defaultValue={filters.from} className="field-input" />
        </div>
        <div>
          <label htmlFor="to" className="field-label">To date</label>
          <input id="to" name="to" type="date" defaultValue={filters.to} className="field-input" />
        </div>
        <div>
          <label htmlFor="doctor" className="field-label">Doctor</label>
          <select id="doctor" name="doctor" defaultValue={filters.doctor} className="field-input">
            <option value="">All doctors</option>
            {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-3">
          <button className="btn btn-primary">Apply filters</button>
          <Link href="/staff/appointments/history" className="btn btn-secondary">Reset</Link>
        </div>
      </form>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {total} historical appointment{total === 1 ? "" : "s"}{filtered ? " match your filters" : ""} · newest first
      </p>
      <div className="mt-3">
        {items.length === 0
          ? <p className="rounded-lg border border-line bg-white p-8 text-center text-muted">No historical appointments found. Completed, cancelled and no-show appointments appear here.</p>
          : <AppointmentTable items={items} />}
      </div>

      <Pagination page={page} pages={pages} hrefFor={pageHref} />
    </>
  );
}
