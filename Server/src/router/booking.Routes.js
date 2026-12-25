import express from "express";
import {
  createBooking,
  deleteBooking,
  getAllBookings,
  getUserBookings,
  updateBooking,
} from "../controller/booking.Controller.js";
import { protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.middleware.js";
import { selfOrAdmin } from "../middleware/selfOrAdmin.middleware.js";

const router = express.Router();

router.post("/bookings", protect, createBooking);
router.get(
  "/bookings/my-bookings/:userId",
  protect,
  selfOrAdmin("userId"),
  getUserBookings,
);
router.get("/bookings", protect, adminOnly, getAllBookings);
router.put("/bookings/:id", protect, adminOnly, updateBooking);
router.delete("/bookings/:id", protect, adminOnly, deleteBooking);

export default router;
