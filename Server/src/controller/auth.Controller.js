import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/auth.Model.js";
import Doctor from "../model/doctor.Model.js";
import { hashPassword } from "../utils/password.js";
import { isEmail, isText, normalizeEmail } from "../utils/validation.js";

export const register = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  if (![name, email, password, confirmPassword].every(isText)) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  if (name.trim().length < 3) {
    return res.status(400).json({ message: "Name must be at least 3 characters" });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters" });
  }

  if (!isEmail(email)) {
    return res.status(400).json({ message: "Please enter a valid email" });
  }

  if (await User.exists({ email: normalizeEmail(email) })) {
    return res.status(409).json({ message: "Email already exists" });
  }

  // Public registration always creates a normal user
  const user = await User.create({
    name: name.trim(),
    email: normalizeEmail(email),
    hash_password: await hashPassword(password),
    role: "user",
  });

  return res.status(201).json({
    message: "Account created",
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!isText(email) || !isText(password)) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  const user = await User.findOne({ email: normalizeEmail(email) });

  // Same answer for both cases, so nobody can find out which emails are registered
  if (!user || !(await bcrypt.compare(password, user.hash_password))) {
    return res.status(401).json({ message: "Email or password is incorrect" });
  }

  let doctorId = null;

  if (user.role === "doctor") {
    const doctor = await Doctor.findOne({ user: user._id });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor profile not found" });
    }

    doctorId = doctor._id;
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "2h",
  });

  return res.status(200).json({
    message: "Login successful",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      doctorId,
    },
    token,
  });
};
