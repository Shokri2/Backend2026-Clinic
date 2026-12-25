import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";
import { showError } from "../utils/errors";

const findService = async (id) => {
  const { data } = await api.get("/services");
  const service = data.find((item) => String(item._id) === String(id));

  if (!service) toast.error("Service not found");

  return { service };
};

const findDoctor = async (id) => {
  const { data } = await api.get(`/doctors/${id}`);
  return { doctor: data };
};

// Loads what the patient is booking: a service or a doctor
export const useBookingTarget = ({ serviceId, doctorId, enabled }) => {
  const [target, setTarget] = useState({});
  const [loading, setLoading] = useState(enabled);

  useEffect(() => {
    if (!enabled) return undefined;

    let active = true;

    (serviceId ? findService(serviceId) : findDoctor(doctorId))
      .then((found) => active && setTarget(found))
      .catch((error) => {
        if (active) showError(error, "Unable to load booking information");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [serviceId, doctorId, enabled]);

  return { ...target, loading };
};
