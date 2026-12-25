import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { Appointment, api, clear, createAccount, futureDate, start, stop } from "./setup.js";

before(start);
after(stop);
beforeEach(clear);

const book = (account, body) =>
  api
    .post("/api/appointments")
    .set(account.auth)
    .send({ date: futureDate, time: "10:00", ...body });

test("patients always book for themselves and can't choose the status", async () => {
  const user = await createAccount("user");
  const other = await createAccount("user", "other@test.com");
  const doctor = await createAccount("doctor");

  const res = await book(user, {
    doctor: doctor.doctorId,
    user: other.id,
    status: "Completed",
  });

  assert.equal(res.status, 201);
  assert.equal(res.body.appointment.user._id, user.id);
  assert.equal(res.body.appointment.status, "Booked");
});

test("a doctor can't be booked twice at the same time", async () => {
  const user = await createAccount("user");
  const other = await createAccount("user", "other@test.com");
  const { doctorId: doctor } = await createAccount("doctor");

  assert.equal((await book(user, { doctor })).status, 201);
  assert.equal((await book(other, { doctor })).status, 409);
  assert.equal((await book(other, { doctor, time: "11:00" })).status, 201);
});

test("two requests at the same moment create one appointment", async () => {
  const user = await createAccount("user");
  const { doctorId: doctor } = await createAccount("doctor");

  const results = await Promise.all([1, 2, 3, 4].map(() => book(user, { doctor })));
  const statuses = results.map((res) => res.status).sort();

  assert.deepEqual(statuses, [201, 409, 409, 409]);
  assert.equal(await Appointment.countDocuments(), 1);
});

test("a cancelled appointment frees its time", async () => {
  const admin = await createAccount("admin");
  const user = await createAccount("user");
  const { doctorId: doctor } = await createAccount("doctor");

  const first = await book(user, { doctor });
  const cancel = await api
    .put(`/api/appointments/${first.body.appointment._id}/status`)
    .set(admin.auth)
    .send({ status: "Cancelled" });

  assert.equal(cancel.body.appointment.status, "Cancelled");
  assert.equal((await book(user, { doctor })).status, 201);
});

test("past dates and invalid times are rejected", async () => {
  const user = await createAccount("user");
  const { doctorId: doctor } = await createAccount("doctor");

  assert.equal((await book(user, { doctor, date: "2020-01-01" })).status, 400);
  assert.equal((await book(user, { doctor, date: "2099-02-31" })).status, 400);
  assert.equal((await book(user, { doctor, time: "25:00" })).status, 400);
});

test("an appointment is visible to its patient, its doctor and admins only", async () => {
  const user = await createAccount("user");
  const other = await createAccount("user", "other@test.com");
  const admin = await createAccount("admin");
  const doctor = await createAccount("doctor");
  const otherDoctor = await createAccount("doctor", "doctor2@test.com");

  const res = await book(user, { doctor: doctor.doctorId });
  const url = `/api/appointments/${res.body.appointment._id}`;
  const view = async (account) => (await api.get(url).set(account.auth)).status;

  assert.deepEqual(
    [await view(user), await view(doctor), await view(admin)],
    [200, 200, 200],
  );
  assert.deepEqual([await view(other), await view(otherDoctor)], [404, 404]);
});

test("a doctor can complete only their own appointments", async () => {
  const user = await createAccount("user");
  const doctor = await createAccount("doctor");
  const otherDoctor = await createAccount("doctor", "doctor2@test.com");

  const res = await book(user, { doctor: doctor.doctorId });
  const url = `/api/doctors/appointments/${res.body.appointment._id}/complete`;

  assert.equal((await api.put(url).set(otherDoctor.auth)).status, 404);
  assert.equal((await api.put(url).set(doctor.auth)).status, 200);
  assert.equal((await api.put(url).set(doctor.auth)).status, 400);
});
