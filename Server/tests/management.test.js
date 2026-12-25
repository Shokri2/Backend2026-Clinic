import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { api, clear, createAccount, start, stop } from "./setup.js";

before(start);
after(stop);
beforeEach(clear);

test("shifts: admin manages them, a doctor sees and updates only their own", async () => {
  const admin = await createAccount("admin");
  const doctor = await createAccount("doctor");
  const other = await createAccount("doctor", "doctor2@test.com");

  const created = await api.post("/api/create-shift").set(admin.auth).send({
    employee: doctor.id,
    startTime: "08:00",
    endTime: "16:00",
    shiftNumber: 1,
    isOverTime: false,
  });

  assert.equal(created.status, 201);
  assert.equal(created.body.shift.isOverTime, false);

  const list = await api.get(`/api/employee-shift/${doctor.id}`).set(doctor.auth);
  assert.equal(list.body.shifts.length, 1);
  assert.equal(
    (await api.get(`/api/employee-shift/${doctor.id}`).set(other.auth)).status,
    403,
  );

  const url = `/api/update-shift/${created.body.shift._id}`;
  assert.equal(
    (await api.put(url).set(other.auth).send({ status: "end" })).status,
    403,
  );

  const updated = await api
    .put(url)
    .set(doctor.auth)
    .send({ status: "in progress", startTime: "12:00" });

  assert.equal(updated.body.shift.status, "in progress");
  assert.equal(updated.body.shift.startTime, "08:00");
  assert.equal(
    (await api.put(url).set(doctor.auth).send({ status: "sleeping" })).status,
    400,
  );
  assert.equal(
    (await api.delete(`/api/delete-shift/${created.body.shift._id}`).set(admin.auth)).status,
    200,
  );
});

test("categories: create, update and delete", async () => {
  const { auth } = await createAccount("admin");

  const created = await api.post("/api/create-category").set(auth).send({ name: "Dental" });
  const id = created.body.category._id;

  const updated = await api.put(`/api/update-category/${id}`).set(auth).send({ name: "Eyes" });
  assert.equal(updated.body.category.name, "Eyes");

  assert.equal((await api.delete(`/api/delete-category/${id}`).set(auth)).status, 200);
  assert.equal((await api.get("/api/all-categories")).body.categories.length, 0);
});

test("services: admin creates one, visitors can read it", async () => {
  const { auth } = await createAccount("admin");

  await api
    .post("/api/services")
    .set(auth)
    .send({ title: "X-ray", description: "Scan", price: 40 });

  assert.equal((await api.get("/api/services")).body[0].title, "X-ray");
});
