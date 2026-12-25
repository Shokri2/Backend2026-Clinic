import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { Service, api, clear, createAccount, password, start, stop } from "./setup.js";

before(start);
after(stop);
beforeEach(clear);

const id = "64b7f0f0f0f0f0f0f0f0f0f0";

const adminRoutes = [
  ["get", "/api/bookings"],
  ["put", `/api/bookings/${id}`],
  ["delete", `/api/bookings/${id}`],
  ["post", "/api/doctors"],
  ["put", `/api/doctors/${id}`],
  ["delete", `/api/doctors/${id}`],
  ["post", "/api/services"],
  ["put", `/api/services/${id}`],
  ["delete", `/api/services/${id}`],
  ["get", "/api/appointments"],
  ["put", `/api/appointments/${id}`],
  ["delete", `/api/appointments/${id}`],
  ["get", "/api/all-users"],
  ["put", `/api/update-user-role/${id}`],
  ["delete", `/api/delete-user/${id}`],
  ["post", "/api/create-category"],
  ["post", "/api/create-menu"],
  ["post", "/api/create-shift"],
  ["get", "/api/all-shifts"],
  ["delete", `/api/delete-shift/${id}`],
];

test("admin routes reject visitors (401), patients and doctors (403)", async () => {
  const user = await createAccount("user");
  const doctor = await createAccount("doctor");

  for (const [method, url] of adminRoutes) {
    const name = `${method} ${url}`;
    assert.equal((await api[method](url)).status, 401, name);
    assert.equal((await api[method](url).set(user.auth)).status, 403, name);
    assert.equal((await api[method](url).set(doctor.auth)).status, 403, name);
  }
});

test("a patient can't read another patient's profile, bookings or appointments", async () => {
  const first = await createAccount("user");
  const second = await createAccount("user", "second@test.com");

  for (const url of ["user", "bookings/my-bookings", "appointments/user"]) {
    const own = await api.get(`/api/${url}/${first.id}`).set(first.auth);
    const other = await api.get(`/api/${url}/${second.id}`).set(first.auth);
    const visitor = await api.get(`/api/${url}/${first.id}`);

    assert.deepEqual([own.status, other.status, visitor.status], [200, 403, 401], url);
  }
});

test("doctor emails are visible to admins only", async () => {
  const admin = await createAccount("admin");
  await createAccount("doctor");

  const visitor = await api.get("/api/doctors");
  const asAdmin = await api.get("/api/doctors").set(admin.auth);

  assert.equal(visitor.body.length, 1);
  assert.ok(!JSON.stringify(visitor.body).includes("doctor@test.com"));
  assert.equal(asAdmin.body[0].user.email, "doctor@test.com");
});

test("a booking's owner and price can't be set by the client", async () => {
  const user = await createAccount("user");
  const other = await createAccount("user", "other@test.com");
  const service = await Service.create({ title: "X-ray", description: "Scan", price: 40 });

  const res = await api
    .post("/api/bookings")
    .set(user.auth)
    .send({ service: service._id, user: other.id, price: 1, date: "2099-05-10", time: "10:00" });

  assert.equal(res.status, 201);
  assert.equal(res.body.booking.price, 40);
  assert.equal(res.body.booking.user._id, user.id);
});

test("a new doctor gets a random password that works", async () => {
  const admin = await createAccount("admin");
  const create = (email) =>
    api
      .post("/api/doctors")
      .set(admin.auth)
      .send({ name: "Dr. Lina", email, department: "Dental", experience: 3, price: 25 });

  const first = await create("lina@test.com");
  const second = await create("lina2@test.com");

  assert.equal(first.status, 201);
  assert.notEqual(first.body.login.password, second.body.login.password);
  assert.equal((await api.post("/api/auth/login").send(first.body.login)).status, 200);
});

test("an admin can't delete or demote their own account", async () => {
  const admin = await createAccount("admin");

  const remove = await api.delete(`/api/delete-user/${admin.id}`).set(admin.auth);
  const demote = await api
    .put(`/api/update-user-role/${admin.id}`)
    .set(admin.auth)
    .send({ role: "user" });

  assert.deepEqual([remove.status, demote.status], [400, 400]);
  assert.equal(
    (await api.post("/api/auth/login").send({ email: "admin@test.com", password })).body.user.role,
    "admin",
  );
});

test("an invalid id returns 400, not 500", async () => {
  assert.equal((await api.get("/api/doctors/not-an-id")).status, 400);
});
