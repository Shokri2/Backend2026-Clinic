import express from "express";
import {
  createShift,
  deleteShift,
  getAllShifts,
  getEmployeeShifts,
  updateShift,
} from "../controller/shift.Controller.js";
import { protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.middleware.js";
import { selfOrAdmin } from "../middleware/selfOrAdmin.middleware.js";

const route = express.Router();

route.post("/create-shift", protect, adminOnly, createShift);
route.get("/all-shifts", protect, adminOnly, getAllShifts);
route.get("/employee-shift/:id", protect, selfOrAdmin(), getEmployeeShifts);
route.put("/update-shift/:id", protect, updateShift);
route.delete("/delete-shift/:id", protect, adminOnly, deleteShift);

export default route;
