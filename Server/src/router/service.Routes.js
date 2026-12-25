import express from "express";
import {
  createService,
  deleteService,
  getServiceById,
  getServices,
  updateService,
} from "../controller/service.Controller.js";
import { protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.middleware.js";

const router = express.Router();

router.get("/services", getServices);
router.get("/services/:id", getServiceById);
router.post("/services", protect, adminOnly, createService);
router.put("/services/:id", protect, adminOnly, updateService);
router.delete("/services/:id", protect, adminOnly, deleteService);

export default router;
