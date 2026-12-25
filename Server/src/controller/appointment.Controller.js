import Appointment from "../model/appointment.Model.js";
import Doctor from "../model/doctor.Model.js";
import Service from "../model/Service.Model.js";
import { checkSchedule, isDate, isTime, pick } from "../utils/validation.js";

const populate = (query) =>
  query
    .populate("user", "name email role")
    .populate("service")
    .populate("doctor");

const isSlotTaken = ({ doctor, date, time }, exceptId) =>
  Appointment.exists({
    doctor,
    date,
    time,
    status: { $in: ["Booked", "Pending"] },
    ...(exceptId ? { _id: { $ne: exceptId } } : {}),
  });

const slotTakenMessage = "This time is already booked. Please choose another time.";

export const createAppointment = async (req, res) => {
  const { service, doctor, date, time } = req.body;

  const scheduleError = checkSchedule({ date, time });

  if (scheduleError) {
    return res.status(400).json({ message: scheduleError });
  }

  if (!service && !doctor) {
    return res.status(400).json({ message: "Service or doctor is required" });
  }

  if (service && !(await Service.exists({ _id: service }))) {
    return res.status(404).json({ message: "Service not found" });
  }

  if (doctor && !(await Doctor.exists({ _id: doctor }))) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  if (doctor && (await isSlotTaken({ doctor, date, time }))) {
    return res.status(409).json({ message: slotTakenMessage });
  }

  // Patients always book for themselves. Only an admin can book for someone else.
  const user =
    req.user.role === "admin" && req.body.user ? req.body.user : req.user.id;

  const appointment = await Appointment.create({
    user,
    service: service || undefined,
    doctor: doctor || undefined,
    date,
    time,
  });

  return res.status(201).json({
    message: "Appointment created successfully",
    appointment: await populate(Appointment.findById(appointment._id)),
  });
};

export const getAllAppointments = async (req, res) => {
  const appointments = await populate(Appointment.find()).sort({ date: 1, time: 1 });

  return res.status(200).json({ message: "Appointments found", appointments });
};

export const getUserAppointments = async (req, res) => {
  const appointments = await populate(
    Appointment.find({ user: req.params.userId }),
  ).sort({ date: 1, time: 1 });

  return res.status(200).json({ message: "User appointments found", appointments });
};

export const getAppointmentById = async (req, res) => {
  const appointment = await populate(Appointment.findById(req.params.id));

  const canView =
    appointment &&
    (req.user.role === "admin" ||
      String(appointment.user?._id) === req.user.id ||
      String(appointment.doctor?.user) === req.user.id);

  // 404 in both cases, so the response doesn't reveal that the appointment exists
  if (!canView) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  return res.status(200).json({ message: "Appointment found", appointment });
};

export const updateAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  const changes = pick(req.body, ["date", "time", "service", "doctor", "status"]);

  if (changes.date !== undefined && !isDate(changes.date)) {
    return res.status(400).json({ message: "Date must be a valid YYYY-MM-DD date" });
  }

  if (changes.time !== undefined && !isTime(changes.time)) {
    return res.status(400).json({ message: "Time must be in HH:MM format" });
  }

  appointment.set(changes);

  const holdsSlot =
    appointment.doctor && ["Booked", "Pending"].includes(appointment.status);

  if (holdsSlot && (await isSlotTaken(appointment, appointment._id))) {
    return res.status(409).json({ message: slotTakenMessage });
  }

  await appointment.save();

  return res.status(200).json({
    message: "Appointment updated successfully",
    appointment: await populate(Appointment.findById(appointment._id)),
  });
};

export const updateAppointmentStatus = (req, res) => {
  if (!req.body.status) {
    return res.status(400).json({ message: "Status is required" });
  }

  req.body = { status: req.body.status };

  return updateAppointment(req, res);
};

export const deleteAppointment = async (req, res) => {
  const appointment = await Appointment.findByIdAndDelete(req.params.id);

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  return res.status(200).json({ message: "Appointment deleted successfully" });
};
