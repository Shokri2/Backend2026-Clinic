import Doctor from "../model/doctor.Model.js";
import User from "../model/auth.Model.js";
import Appointment from "../model/appointment.Model.js";
import { generatePassword, hashPassword } from "../utils/password.js";
import { escapeRegex, isEmail, isText, normalizeEmail } from "../utils/validation.js";

// Doctors' login emails are only visible to admins
const withAccount = (query, req) =>
  req.user?.role === "admin" ? query.populate("user", "name email role") : query.select("-user");

export const getDoctors = async (req, res) => {
  const { search, department } = req.query;

  const filter = {};

  if (typeof search === "string" && search) {
    filter.name = {
      $regex: escapeRegex(search),
      $options: "i",
    };
  }

  if (typeof department === "string" && department) {
    filter.department = department;
  }

  const doctors = await withAccount(Doctor.find(filter), req);

  return res.status(200).json(doctors);
};

export const getDoctorById = async (req, res) => {
  const doctor = await withAccount(Doctor.findById(req.params.id), req);

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor not found",
    });
  }

  return res.status(200).json(doctor);
};

export const createDoctor = async (req, res) => {
  const { name, email, department, experience, price, image, about } =
    req.body;

  if (!isText(name)) {
    return res.status(400).json({
      message: "Doctor name is required",
    });
  }

  if (!isText(email)) {
    return res.status(400).json({
      message: "Email is required",
    });
  }

  if (!isText(department)) {
    return res.status(400).json({
      message: "Department is required",
    });
  }

  if (experience === undefined || experience === null || experience === "") {
    return res.status(400).json({
      message: "Experience is required",
    });
  }

  if (price === undefined || price === null || price === "") {
    return res.status(400).json({
      message: "Price is required",
    });
  }

  if (Number(price) < 20 || Number(price) > 50) {
    return res.status(400).json({
      message: "Doctor price must be between 20 and 50",
    });
  }

  if (!isEmail(email)) {
    return res.status(400).json({
      message: "Please enter a valid email",
    });
  }

  const normalizedEmail = normalizeEmail(email);

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    return res.status(400).json({
      message: "Email is already used",
    });
  }

  // Random temporary password, returned once so the admin can pass it on
  const temporaryPassword = generatePassword();

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    hash_password: await hashPassword(temporaryPassword),
    role: "doctor",
  });

  try {
    const doctor = await Doctor.create({
      user: user._id,
      name: name.trim(),
      department: department.trim(),
      experience: Number(experience),
      price: Number(price),
      image,
      about,
    });

    const populatedDoctor = await Doctor.findById(doctor._id).populate(
      "user",
      "name email role",
    );

    return res.status(201).json({
      message: "Doctor created successfully",

      doctor: populatedDoctor,

      login: {
        email: normalizedEmail,
        password: temporaryPassword,
      },
    });
  } catch (doctorError) {
    // If creating the doctor fails,
    // delete the user account that was created
    await User.findByIdAndDelete(user._id);

    throw doctorError;
  }
};

export const updateDoctor = async (req, res) => {
  const { id } = req.params;

  const {
    name,
    email,
    password,
    department,
    experience,
    price,
    image,
    about,
  } = req.body;

  const doctor = await Doctor.findById(id);

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor not found",
    });
  }

  if (email !== undefined && !isEmail(email)) {
    return res.status(400).json({
      message: "Please enter a valid email",
    });
  }

  if (
    email !== undefined &&
    (await User.exists({ email: normalizeEmail(email), _id: { $ne: doctor.user } }))
  ) {
    return res.status(400).json({
      message: "Email is already used by another user",
    });
  }

  const updateDoctorData = {};

  if (name !== undefined) {
    if (!isText(name)) {
      return res.status(400).json({
        message: "Doctor name cannot be empty",
      });
    }

    updateDoctorData.name = name.trim();
  }

  if (department !== undefined) {
    if (!isText(department)) {
      return res.status(400).json({
        message: "Department cannot be empty",
      });
    }

    updateDoctorData.department = department.trim();
  }

  if (experience !== undefined) {
    if (Number(experience) < 0) {
      return res.status(400).json({
        message: "Experience cannot be negative",
      });
    }

    updateDoctorData.experience = Number(experience);
  }

  if (price !== undefined) {
    if (Number(price) < 20 || Number(price) > 50) {
      return res.status(400).json({
        message: "Doctor price must be between 20 and 50",
      });
    }

    updateDoctorData.price = Number(price);
  }

  if (image !== undefined) {
    updateDoctorData.image = image;
  }

  if (about !== undefined) {
    updateDoctorData.about = about;
  }

  const updatedDoctor = await Doctor.findByIdAndUpdate(id, updateDoctorData, {
    returnDocument: "after",
    runValidators: true,
  });

  if (doctor.user) {
    const updateUserData = {};

    if (name !== undefined) {
      updateUserData.name = name.trim();
    }

    if (email !== undefined) {
      updateUserData.email = normalizeEmail(email);
    }

    if (password && password.trim() !== "") {
      if (password.length < 8) {
        return res.status(400).json({
          message: "Password must be at least 8 characters",
        });
      }

      updateUserData.hash_password = await hashPassword(password);
    }

    if (Object.keys(updateUserData).length > 0) {
      await User.findByIdAndUpdate(doctor.user, updateUserData, {
        returnDocument: "after",
        runValidators: true,
      });
    }
  }

  const finalDoctor = await Doctor.findById(updatedDoctor._id).populate(
    "user",
    "name email role",
  );

  return res.status(200).json({
    message: "Doctor updated successfully",
    doctor: finalDoctor,
  });
};

export const deleteDoctor = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor not found",
    });
  }

  // Delete linked User account
  if (doctor.user) {
    await User.findByIdAndDelete(doctor.user);
  }

  // Delete Doctor
  await Doctor.findByIdAndDelete(req.params.id);

  return res.status(200).json({
    message: "Doctor deleted successfully",
  });
};

export const getDoctorAppointments = async (req, res) => {
  if (!req.user || !req.user.id) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const doctor = await Doctor.findOne({
    user: req.user.id,
  });

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor profile not found",
    });
  }

  const appointments = await Appointment.find({
    doctor: doctor._id,
  })
    .populate("user", "name email role")
    .populate("service")
    .populate("doctor")
    .sort({
      date: 1,
      time: 1,
    });

  return res.status(200).json({
    message: "Doctor appointments found",
    appointments,
  });
};

export const completeDoctorAppointment = async (req, res) => {
  if (!req.user || !req.user.id) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: "Appointment ID is required",
    });
  }

  const doctor = await Doctor.findOne({
    user: req.user.id,
  });

  if (!doctor) {
    return res.status(404).json({
      message: "Doctor profile not found",
    });
  }

  const appointment = await Appointment.findOne({
    _id: id,
    doctor: doctor._id,
  });

  if (!appointment) {
    return res.status(404).json({
      message: "Appointment not found or does not belong to this doctor",
    });
  }

  if (appointment.status === "Cancelled") {
    return res.status(400).json({
      message: "Cancelled appointment cannot be completed",
    });
  }

  if (appointment.status === "Completed") {
    return res.status(400).json({
      message: "Appointment is already completed",
    });
  }

  appointment.status = "Completed";

  await appointment.save();

  const updatedAppointment = await Appointment.findById(appointment._id)
    .populate("user", "name email role")
    .populate("service")
    .populate("doctor");

  return res.status(200).json({
    message: "Appointment completed successfully",
    appointment: updatedAppointment,
  });
};
