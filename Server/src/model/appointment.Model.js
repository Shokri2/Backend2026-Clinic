import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    // ================= USER =================
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ================= SERVICE =================
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: false,
    },

    // ================= DOCTOR =================
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: false,
    },

    // ================= DATE =================
    date: {
      type: String,
      required: true,
    },

    // ================= TIME =================
    time: {
      type: String,
      required: true,
    },

    // ================= STATUS =================
    status: {
      type: String,
      enum: ["Booked", "Pending", "Completed", "Cancelled"],
      default: "Booked",
    },
  },
  {
    timestamps: true,
  },
);

// A doctor can't have two booked appointments at the same time. The controller
// checks this first; the index also covers two requests at the same moment.
appointmentSchema.index(
  { doctor: 1, date: 1, time: 1 },
  {
    unique: true,
    partialFilterExpression: { doctor: { $exists: true }, status: "Booked" },
  },
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

export default Appointment;
