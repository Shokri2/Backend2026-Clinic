const CANCELLED = ["cancelled", "canceled"];

export const getStatus = (appointment) => appointment?.status || "Booked";

export const isCompleted = (appointment) =>
  getStatus(appointment).toLowerCase() === "completed";

export const isCancelled = (appointment) =>
  CANCELLED.includes(getStatus(appointment).toLowerCase());

export const isUpcoming = (appointment) =>
  !isCompleted(appointment) && !isCancelled(appointment);

export const BOOKING_FILTERS = {
  All: () => true,
  Upcoming: isUpcoming,
  Completed: isCompleted,
  Cancelled: isCancelled,
};

export const countByStatus = (appointments, status) =>
  appointments.filter((appointment) => appointment.status === status).length;

// The earliest appointment that is not completed or cancelled
export const getNextAppointment = (appointments) => {
  const startsAt = ({ date, time }) =>
    new Date(`${date || "9999-12-31"}T${time || "23:59"}`);

  const [next] = appointments
    .filter(isUpcoming)
    .sort((a, b) => startsAt(a) - startsAt(b));

  return next || null;
};

// `service` and `doctor` can be a full object or only an id
export const getServiceName = (appointment) =>
  typeof appointment?.service === "object"
    ? appointment.service?.title || appointment.service?.name || null
    : appointment?.serviceTitle || appointment?.serviceName || null;

export const getDoctorName = (appointment) =>
  typeof appointment?.doctor === "object"
    ? appointment.doctor?.name || appointment.doctor?.fullName || null
    : appointment?.doctorName || null;

export const getPrice = (appointment) =>
  appointment?.service?.price ??
  appointment?.servicePrice ??
  appointment?.price ??
  null;

// Admin search: patient name, patient email, doctor or service
export const filterAppointments = (appointments, search, status) => {
  const text = search.toLowerCase().trim();

  return appointments.filter((appointment) => {
    const { user, doctor, service } = appointment;
    const matchesText = [user?.name, user?.email, doctor?.name, service?.title]
      .some((value) => (value || "").toLowerCase().includes(text));

    return matchesText && (status === "all" || appointment.status === status);
  });
};
