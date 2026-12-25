import express from "express";

import {
  createAppointment,
  getAllAppointments,
  getUserAppointments,
  getAppointmentById,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
} from "../controller/appointment.Controller.js";

import { protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.middleware.js";
import { selfOrAdmin } from "../middleware/selfOrAdmin.middleware.js";

const router = express.Router();

router.post("/appointments", protect, createAppointment);

router.get("/appointments/user/:userId", protect, selfOrAdmin("userId"), getUserAppointments);

router.get("/appointments", protect, adminOnly, getAllAppointments);

router.get("/appointments/:id", protect, getAppointmentById);

router.put("/appointments/:id", protect, adminOnly, updateAppointment);

router.put(
  "/appointments/:id/status",
  protect,
  adminOnly,
  updateAppointmentStatus,
);

router.delete("/appointments/:id", protect, adminOnly, deleteAppointment);

export default router;
