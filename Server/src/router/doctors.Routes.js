import express from "express";

import {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  getDoctorAppointments,
  completeDoctorAppointment,
} from "../controller/doctor.Controller.js";

import { optionalAuth, protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.middleware.js";
import { doctorOnly } from "../middleware/doctorOnly.middleware.js";

const route = express.Router();

route.get("/doctors", optionalAuth, getDoctors);

route.get("/doctors/appointments", protect, doctorOnly, getDoctorAppointments);

route.put(
  "/doctors/appointments/:id/complete",
  protect,
  doctorOnly,
  completeDoctorAppointment,
);

route.get("/doctors/:id", optionalAuth, getDoctorById);

route.post("/doctors", protect, adminOnly, createDoctor);

route.put("/doctors/:id", protect, adminOnly, updateDoctor);

route.delete("/doctors/:id", protect, adminOnly, deleteDoctor);

export default route;
