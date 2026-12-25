import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";

process.env.JWT_SECRET = "test-secret";
process.env.AUTH_RATE_LIMIT = "1000";

const { default: app } = await import("../src/app.js");
const { default: User } = await import("../src/model/auth.Model.js");
const { default: Doctor } = await import("../src/model/doctor.Model.js");
const { default: Service } = await import("../src/model/Service.Model.js");
const { default: Appointment } = await import("../src/model/appointment.Model.js");
const { hashPassword } = await import("../src/utils/password.js");

export { app, User, Doctor, Service, Appointment };
export const api = request(app);
export const password = "correct-horse-battery";
export const futureDate = "2099-05-10";

let mongo;

export const start = async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await Appointment.init();
};

export const stop = async () => {
  await mongoose.disconnect();
  await mongo.stop();
};

export const clear = () =>
  Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));

// Creates an account and returns its id and a ready Authorization header
export const createAccount = async (role, email = `${role}@test.com`) => {
  const user = await User.create({
    name: `Test ${role}`,
    email,
    role,
    hash_password: await hashPassword(password),
  });

  let doctor = null;

  if (role === "doctor") {
    doctor = await Doctor.create({
      user: user._id,
      name: user.name,
      department: "Cardiology",
      experience: 5,
      price: 30,
    });
  }

  const res = await api.post("/api/auth/login").send({ email, password });

  return {
    id: String(user._id),
    doctorId: doctor && String(doctor._id),
    auth: { Authorization: `Bearer ${res.body.token}` },
  };
};
