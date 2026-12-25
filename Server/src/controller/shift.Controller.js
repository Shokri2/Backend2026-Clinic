import Shift from "../model/shift.Model.js";
import User from "../model/auth.Model.js";
import { isTime, pick } from "../utils/validation.js";

const populate = (query) => query.populate("employee", "name email role");

export const createShift = async (req, res) => {
  const { employee, startTime, endTime, shiftNumber, isOverTime } = req.body;

  if (!employee || !startTime || !endTime || !shiftNumber) {
    return res.status(400).json({ message: "Please enter the shift details!" });
  }

  if (!isTime(startTime) || !isTime(endTime)) {
    return res.status(400).json({ message: "Times must be in HH:MM format" });
  }

  if (!(await User.exists({ _id: employee, role: "doctor" }))) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  const shift = await Shift.create({
    employee,
    startTime,
    endTime,
    shiftNumber,
    isOverTime: isOverTime === true,
  });

  return res.status(201).json({ message: "shift created!", shift });
};

export const getAllShifts = async (req, res) => {
  const shifts = await populate(Shift.find()).sort({ createdAt: -1 });

  return res.status(200).json({ message: "shifts found", shifts });
};

export const getEmployeeShifts = async (req, res) => {
  const shifts = await populate(Shift.find({ employee: req.params.id })).sort({
    createdAt: -1,
  });

  return res.status(200).json({ message: "shifts found", shifts });
};

// Doctors can update the status of their own shifts. Admins can edit everything.
export const updateShift = async (req, res) => {
  const shift = await Shift.findById(req.params.id);

  if (!shift) {
    return res.status(404).json({ message: "Shift not found" });
  }

  const isAdmin = req.user.role === "admin";

  if (!isAdmin && String(shift.employee) !== req.user.id) {
    return res.status(403).json({ message: "not allowed" });
  }

  const allowed = isAdmin
    ? ["startTime", "endTime", "shiftNumber", "isOverTime", "status"]
    : ["status"];

  shift.set(pick(req.body, allowed));
  await shift.save();

  return res.status(200).json({ message: "shift updated!", shift });
};

export const deleteShift = async (req, res) => {
  const shift = await Shift.findByIdAndDelete(req.params.id);

  if (!shift) {
    return res.status(404).json({ message: "Shift not found" });
  }

  return res.status(200).json({ message: "shift deleted!" });
};
