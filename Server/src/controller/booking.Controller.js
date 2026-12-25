import Booking from "../model/booking.Model.js";
import Service from "../model/Service.Model.js";
import { checkSchedule, pick } from "../utils/validation.js";

const populate = (query) =>
  query
    .populate("user", "name email")
    .populate("service", "title description price image");

export const createBooking = async (req, res) => {
  const { service: serviceId, date, time } = req.body;

  if (!serviceId) {
    return res.status(400).json({ message: "Service is required" });
  }

  const scheduleError = checkSchedule({ date, time });

  if (scheduleError) {
    return res.status(400).json({ message: scheduleError });
  }

  const service = await Service.findById(serviceId);

  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  // The owner comes from the token and the price from the database,
  // never from the request body.
  const booking = await Booking.create({
    user: req.user.id,
    service: service._id,
    date,
    time,
    price: service.price ?? 0,
  });

  res.status(201).json({
    message: "Appointment booked successfully",
    booking: await populate(Booking.findById(booking._id)),
  });
};

export const getUserBookings = async (req, res) => {
  const bookings = await populate(Booking.find({ user: req.params.userId })).sort({
    date: 1,
    time: 1,
  });

  res.json(bookings);
};

export const getAllBookings = async (req, res) => {
  res.json(await populate(Booking.find()).sort({ createdAt: -1 }));
};

export const updateBooking = async (req, res) => {
  const booking = await populate(
    Booking.findByIdAndUpdate(
      req.params.id,
      pick(req.body, ["date", "time", "status"]),
      { returnDocument: "after", runValidators: true },
    ),
  );

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json(booking);
};

export const deleteBooking = async (req, res) => {
  const booking = await Booking.findByIdAndDelete(req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.json({ message: "Booking deleted successfully" });
};
