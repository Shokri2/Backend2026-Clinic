import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./router/auth.Routes.js";
import usersRoutes from "./router/users.Routes.js";
import categoryRoutes from "./router/category.Routes.js";
import menuRoutes from "./router/menue.Routes.js";
import serviceRoutes from "./router/service.Routes.js";
import doctorRoutes from "./router/doctors.Routes.js";
import bookingRoutes from "./router/booking.Routes.js";
import appointmentRoutes from "./router/appointment.Routes.js";
import shiftRoutes from "./router/shifts.Routes.js";
import { errorHandler, notFound } from "./middleware/error.middleware.js";

const app = express();

// Render runs the app behind one proxy: needed for correct client IPs in rate limits
app.set("trust proxy", 1);

app.use(
  helmet({
    // The frontend is on another origin and loads images from /uploads
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

app.use(
  cors({
    origin: (process.env.CLIENT_URL || "http://localhost:5173")
      .split(",")
      .map((url) => url.trim()),
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

// Folder name is case-sensitive on Linux
app.use("/uploads", express.static("Uploads"));

app.use(express.json({ limit: "100kb" }));

// Express 5 leaves req.body undefined when no body is sent
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

app.get("/health", (req, res) => {
  res.send("Server running");
});

app.use("/api", authRoutes);
app.use("/api", usersRoutes);
app.use("/api", categoryRoutes);
app.use("/api", menuRoutes);
app.use("/api", serviceRoutes);
app.use("/api", doctorRoutes);
app.use("/api", bookingRoutes);
app.use("/api", appointmentRoutes);
app.use("/api", shiftRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
