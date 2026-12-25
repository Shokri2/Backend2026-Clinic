import assert from "node:assert/strict";
import { test } from "node:test";
import { BOOKING_TIMES } from "../src/utils/bookingTimes.js";
import { validateDoctor } from "../src/utils/doctors.js";
import { formatDate, formatTime, initial } from "../src/utils/format.js";
import { filterUsers, validateUser } from "../src/utils/users.js";

const doctor = {
  name: "Dr. Lina",
  email: "lina@example.test",
  department: "Cardiology",
  experience: 9,
  price: 30,
};

test("a valid doctor passes and each wrong field is reported", () => {
  assert.equal(validateDoctor(doctor), null);
  assert.match(validateDoctor({ ...doctor, name: " " }), /name/);
  assert.match(validateDoctor({ ...doctor, email: "lina" }), /valid email/);
  assert.match(validateDoctor({ ...doctor, experience: -1 }), /experience/);
  assert.match(validateDoctor({ ...doctor, price: 51 }), /between 20 and 50/);
  assert.match(validateDoctor({ ...doctor, price: "" }), /between 20 and 50/);
});

test("a user can keep the old password but can't set a short one", () => {
  const user = { name: "Sara", email: "sara@example.test", password: "" };

  assert.equal(validateUser(user), null);
  assert.match(validateUser({ ...user, password: "short" }), /8 characters/);
  assert.match(validateUser({ ...user, email: "" }), /Email/);
});

test("users are filtered by text and role", () => {
  const users = [
    { name: "Sara", email: "a@example.test", role: "user" },
    { name: "Omar", email: "sara2@example.test", role: "doctor" },
    { role: "admin" },
  ];

  assert.equal(filterUsers(users, "sara", "all").length, 2);
  assert.equal(filterUsers(users, "sara", "doctor").length, 1);
  assert.equal(filterUsers(users, "", "all").length, 3);
});

test("visits run from 8:00 AM to 4:00 PM in half hours", () => {
  assert.equal(BOOKING_TIMES.length, 16);
  assert.deepEqual(BOOKING_TIMES[0], { value: "08:00", label: "8:00 AM - 8:30 AM" });
  assert.equal(BOOKING_TIMES[7].label, "11:30 AM - 12:00 PM");
  assert.deepEqual(BOOKING_TIMES[15], { value: "15:30", label: "3:30 PM - 4:00 PM" });
});

test("dates and times are readable, and bad values don't break the page", () => {
  assert.equal(formatDate("2026-12-28"), "Dec 28, 2026");
  assert.equal(formatDate("2026-12-28", { weekday: true }), "Mon, Dec 28, 2026");
  assert.equal(formatDate(""), "-");
  assert.equal(formatDate(null, { empty: "No date" }), "No date");
  assert.equal(formatDate("soon"), "soon");
  assert.equal(formatTime("14:30").replace(/\s/, " "), "02:30 PM");
  assert.equal(formatTime(""), "No time");
  assert.equal(initial("sara"), "S");
});
