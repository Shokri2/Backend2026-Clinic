import { useEffect, useState } from "react";
import { api } from "../api";

// The api client already sends the token and handles an expired session
export const useUserAppointments = (user) => {
  const userId = user?._id || user?.id;
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(Boolean(userId));

  useEffect(() => {
    if (!userId) return undefined;

    let active = true;

    api
      .get(`/appointments/user/${userId}`)
      .then(({ data }) => {
        const list = Array.isArray(data) ? data : data.appointments || data.data;

        if (active) setAppointments(Array.isArray(list) ? list : []);
      })
      .catch((error) => {
        console.error("Failed to load your appointments", error);
        if (active) setAppointments([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  return { appointments, loading };
};
