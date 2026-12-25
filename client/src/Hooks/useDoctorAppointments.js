import { useEffect, useState } from "react";
import { api } from "../api";

const messageFrom = (error, fallback) => {
  console.error(fallback, error);
  return error.response?.data?.message || fallback;
};

export const useDoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completingId, setCompletingId] = useState(null);

  useEffect(() => {
    api
      .get("/doctors/appointments")
      .then(({ data }) => setAppointments(data.appointments || []))
      .catch((reason) =>
        setError(messageFrom(reason, "Failed to load doctor appointments")),
      )
      .finally(() => setLoading(false));
  }, []);

  const complete = async (id) => {
    setError("");
    setCompletingId(id);

    try {
      await api.put(`/doctors/appointments/${id}/complete`, {});
      setAppointments((current) =>
        current.map((item) =>
          item._id === id ? { ...item, status: "Completed" } : item,
        ),
      );
    } catch (reason) {
      setError(messageFrom(reason, "Failed to complete appointment"));
    } finally {
      setCompletingId(null);
    }
  };

  return { appointments, loading, error, completingId, complete };
};
