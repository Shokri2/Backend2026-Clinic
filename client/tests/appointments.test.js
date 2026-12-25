import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BOOKING_FILTERS,
  countByStatus,
  filterAppointments,
  getDoctorName,
  getNextAppointment,
  getPrice,
  getServiceName,
} from "../src/utils/appointments.js";

const booked = { _id: "1", date: "2026-12-30", time: "11:00", status: "Booked" };
const earlier = { _id: "2", date: "2026-12-28", time: "09:30", status: "Pending" };
const completed = { _id: "3", date: "2026-12-01", time: "09:00", status: "Completed" };
const cancelled = { _id: "4", date: "2026-12-02", time: "09:00", status: "canceled" };
const all = [booked, earlier, completed, cancelled];

const idsFor = (filter) => all.filter(BOOKING_FILTERS[filter]).map((item) => item._id);

test("the next appointment is the earliest one still open", () => {
  assert.equal(getNextAppointment(all)._id, "2");
  assert.equal(getNextAppointment([completed, cancelled]), null);
});

test("each filter keeps its own appointments", () => {
  assert.deepEqual(idsFor("All"), ["1", "2", "3", "4"]);
  assert.deepEqual(idsFor("Upcoming"), ["1", "2"]);
  assert.deepEqual(idsFor("Completed"), ["3"]);
  assert.deepEqual(idsFor("Cancelled"), ["4"]);
});

test("names and price work with a full object, plain fields or nothing", () => {
  const full = { service: { title: "Blood Test", price: 25 }, doctor: { name: "Dr. Lina" } };

  assert.equal(getServiceName(full), "Blood Test");
  assert.equal(getDoctorName(full), "Dr. Lina");
  assert.equal(getPrice(full), 25);
  assert.equal(getServiceName({ service: "id", serviceTitle: "X-Ray" }), "X-Ray");
  assert.equal(getDoctorName({ doctor: null }), null);
  assert.equal(getPrice({}), null);
});

test("the admin search checks patient, doctor and service", () => {
  const list = [
    { user: { name: "Sara", email: "sara@example.test" }, status: "Booked" },
    { user: null, doctor: { name: "Dr. Omar" }, status: "Completed" },
    { service: { title: "Blood Test" }, status: "Booked" },
  ];

  assert.equal(filterAppointments(list, " SARA ", "all").length, 1);
  assert.equal(filterAppointments(list, "omar", "all").length, 1);
  assert.equal(filterAppointments(list, "blood", "Completed").length, 0);
  assert.equal(filterAppointments(list, "", "all").length, 3);
  assert.equal(countByStatus(list, "Booked"), 2);
});
