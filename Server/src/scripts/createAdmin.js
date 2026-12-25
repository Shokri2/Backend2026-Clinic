// Creates the admin account, or resets its password if it already exists.
// Usage: set ADMIN_EMAIL and ADMIN_PASSWORD in .env, then: npm run create:admin
import "dotenv/config";
import mongoose from "mongoose";
import User from "../model/auth.Model.js";
import { hashPassword } from "../utils/password.js";
import { isEmail, normalizeEmail } from "../utils/validation.js";

const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;

if (!isEmail(ADMIN_EMAIL) || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in .env");
  process.exit(1);
}

try {
  await mongoose.connect(MONGO_URI);

  const email = normalizeEmail(ADMIN_EMAIL);

  await User.findOneAndUpdate(
    { email },
    {
      $set: { hash_password: await hashPassword(ADMIN_PASSWORD), role: "admin" },
      $setOnInsert: { name: ADMIN_NAME || "Clinic Admin" },
    },
    { upsert: true },
  );

  console.log(`Admin ready: ${email}`);
} catch (error) {
  console.error("Error creating admin:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
