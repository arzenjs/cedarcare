import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Appointment from "@/models/Appointment";
import { doctors } from "@/data/doctors";
import { escapeRegex } from "@/lib/security";
import { isValidDateString, todayInClinicZone } from "@/lib/scheduling";
import { ACTIVE_STATUSES, HISTORY_STATUSES } from "@/lib/statusTransitions";

export { ACTIVE_STATUSES, HISTORY_STATUSES };
export const PAGE_SIZE = 15;

const DOCTOR_IDS = new Set(doctors.map((d) => d.id));

/** Search by appointment reference, patient name, phone or email. */
function termFilter(term) {
  if (!term) return {};
  if (/^CC-/i.test(term)) return { reference: term.toUpperCase() };
  const or = [{ patientName: new RegExp(escapeRegex(term), "i") }];
  const digits = term.replace(/\D/g, "");
  if (digits.length >= 4) or.push({ patientPhone: new RegExp(digits.split("").join("[\\s-]*")) });
  if (term.includes("@")) or.push({ patientEmail: new RegExp(escapeRegex(term), "i") });
  return { $or: or };
}

async function paginate(filter, { sort, page }) {
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const [items, total] = await Promise.all([
    Appointment.find(filter).sort(sort).skip((pageNum - 1) * PAGE_SIZE).limit(PAGE_SIZE).lean(),
    Appointment.countDocuments(filter),
  ]);
  return {
    items: items.map((a) => ({ ...a, _id: String(a._id) })),
    total,
    page: pageNum,
    pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}

/** Appointments still in the workflow: scheduled, checked in or in progress. */
export async function searchActiveAppointments({ q = "", date = "", doctor = "", status = "", page = 1 } = {}) {
  await connectDB();
  const term = String(q).trim().slice(0, 60);
  const filter = { ...termFilter(term) };
  if (isValidDateString(date)) filter.localDate = date;
  if (DOCTOR_IDS.has(doctor)) filter.doctorId = doctor;
  filter.status = ACTIVE_STATUSES.includes(status) ? status : { $in: ACTIVE_STATUSES };
  return paginate(filter, { sort: { startsAt: 1 }, page });
}

/** Finished appointments: completed, cancelled or no-show. Newest first. */
export async function searchAppointmentHistory({ q = "", from = "", to = "", doctor = "", status = "", page = 1 } = {}) {
  await connectDB();
  const term = String(q).trim().slice(0, 60);
  const filter = { ...termFilter(term) };
  filter.status = HISTORY_STATUSES.includes(status) ? status : { $in: HISTORY_STATUSES };
  if (DOCTOR_IDS.has(doctor)) filter.doctorId = doctor;

  // localDate is a "YYYY-MM-DD" string, so a lexical range filter works and uses the index.
  const range = {};
  if (isValidDateString(from)) range.$gte = from;
  if (isValidDateString(to)) range.$lte = to;
  if (Object.keys(range).length) filter.localDate = range;

  return paginate(filter, { sort: { startsAt: -1 }, page });
}

export async function getAppointmentById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectDB();
  const a = await Appointment.findById(id).populate("statusUpdatedBy", "name").lean();
  return a ? { ...a, _id: String(a._id) } : null;
}

/** Real counts from the database. */
export async function dashboardCounts(now = new Date()) {
  await connectDB();
  const today = todayInClinicZone(now);
  const [today_, upcoming, checkedIn, inProgress, completedToday, cancelledToday] = await Promise.all([
    Appointment.countDocuments({ localDate: today, status: { $ne: "cancelled" } }),
    Appointment.countDocuments({ startsAt: { $gte: now }, status: "scheduled" }),
    Appointment.countDocuments({ status: "checked_in" }),
    Appointment.countDocuments({ status: "in_progress" }),
    Appointment.countDocuments({ localDate: today, status: "completed" }),
    Appointment.countDocuments({ localDate: today, status: "cancelled" }),
  ]);
  return { today: today_, upcoming, checkedIn, inProgress, completedToday, cancelledToday };
}

/** Today's appointments that still need attention (active lifecycle statuses only). */
export async function todaysAppointments(now = new Date()) {
  await connectDB();
  const items = await Appointment.find({ localDate: todayInClinicZone(now), status: { $in: ACTIVE_STATUSES } })
    .sort({ startsAt: 1 })
    .lean();
  return items.map((a) => ({ ...a, _id: String(a._id) }));
}
