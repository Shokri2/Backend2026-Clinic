import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { User, api, clear, createAccount, password, start, stop } from "./setup.js";

before(start);
after(stop);
beforeEach(clear);

const newUser = {
  name: "Ahmad",
  email: "Ahmad@Test.com",
  password,
  confirmPassword: password,
};

test("register always creates a normal user, even if a role is sent", async () => {
  const res = await api.post("/api/auth/register").send({ ...newUser, role: "admin" });

  assert.equal(res.status, 201);
  assert.equal(res.body.user.role, "user");
  assert.equal(res.body.user.email, "ahmad@test.com");
});

test("register rejects a duplicate email and a short password", async () => {
  await api.post("/api/auth/register").send(newUser);

  const duplicate = await api.post("/api/auth/register").send(newUser);
  const short = await api
    .post("/api/auth/register")
    .send({ ...newUser, email: "b@test.com", password: "1234567", confirmPassword: "1234567" });

  assert.equal(duplicate.status, 409);
  assert.equal(short.status, 400);
});

test("login gives the same answer for a wrong password and an unknown email", async () => {
  await createAccount("user");

  const wrong = await api
    .post("/api/auth/login")
    .send({ email: "user@test.com", password: "wrong-password" });
  const unknown = await api
    .post("/api/auth/login")
    .send({ email: "nobody@test.com", password: "wrong-password" });

  assert.equal(wrong.status, 401);
  assert.deepEqual([unknown.status, unknown.body], [wrong.status, wrong.body]);
});

test("login rejects query objects instead of text", async () => {
  await createAccount("user");

  const res = await api
    .post("/api/auth/login")
    .send({ email: { $ne: null }, password: { $ne: null } });

  assert.equal(res.status, 400);
});

test("a deleted account and a removed admin role take effect immediately", async () => {
  const admin = await createAccount("admin");

  await User.updateOne({ _id: admin.id }, { role: "user" });
  assert.equal((await api.get("/api/all-users").set(admin.auth)).status, 403);

  await User.deleteOne({ _id: admin.id });
  assert.equal((await api.get("/api/all-users").set(admin.auth)).status, 401);
});
