import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";
import { showError } from "../utils/errors";

export const useAdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/appointments");
      setAppointments(data.appointments || []);
    } catch (error) {
      showError(error, "Failed to load appointments");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Returns true when the change was saved
  const update = async (id, changes) => {
    try {
      await api.put(`/appointments/${id}`, changes);
      toast.success("Appointment updated successfully");
      load();
      return true;
    } catch (error) {
      showError(error, "Failed to update appointment");
      return false;
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/appointments/${id}`);
      toast.success("Appointment deleted successfully");
      load();
    } catch (error) {
      showError(error, "Failed to delete appointment");
    }
  };

  return { appointments, loading, update, remove };
};
