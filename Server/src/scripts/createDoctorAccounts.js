// Creates a login for every doctor that doesn't have one.
// npm run create:doctors             only doctors without an account
// npm run create:doctors -- --reset  also gives existing accounts a new password
// Each doctor gets a different random password, printed once.
import "dotenv/config";
import mongoose from "mongoose";
import User from "../model/auth.Model.js";
import Doctor from "../model/doctor.Model.js";
import { generatePassword, hashPassword } from "../utils/password.js";

const reset = process.argv.includes("--reset");

const findFreeEmail = async (name) => {
  const base =
    name
      .toLowerCase()
      .replace(/dr\.\s*/g, "")
      .replace(/[^a-z0-9]+/g, ".")
      .replace(/^\.+|\.+$/g, "") || "doctor";

  let email = `${base}@clinic.com`;

  for (let i = 1; await User.exists({ email }); i++) {
    email = `${base}${i}@clinic.com`;
  }

  return email;
};

try {
  await mongoose.connect(process.env.MONGO_URI);

  for (const doctor of await Doctor.find()) {
    const account = doctor.user ? await User.findById(doctor.user) : null;

    if (account && !reset) {
      continue;
    }

    const password = generatePassword();
    const hash_password = await hashPassword(password);
    let email = account?.email;

    if (account) {
      await User.updateOne({ _id: account._id }, { $set: { hash_password } });
    } else {
      email = await findFreeEmail(doctor.name);

      const user = await User.create({
        name: doctor.name,
        email,
        hash_password,
        role: "doctor",
      });

      await Doctor.updateOne({ _id: doctor._id }, { $set: { user: user._id } });
    }

    console.log(`${doctor.name} | ${email} | ${password}`);
  }

  console.log("Done");
} catch (error) {
  console.error("Error creating doctor accounts:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
