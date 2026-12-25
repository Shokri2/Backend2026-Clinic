import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";
import { showError } from "../utils/errors";

export const useAdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/doctors");
      setDoctors(data);
    } catch (error) {
      showError(error, "Failed to load doctors");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Returns the server answer, or null when saving failed.
  // A new doctor's answer holds the login to hand over.
  const save = async (doctor, id) => {
    try {
      const { data } = id
        ? await api.put(`/doctors/${id}`, doctor)
        : await api.post("/doctors", doctor);

      toast.success(`Doctor ${id ? "updated" : "added"} successfully`);
      load();
      return data;
    } catch (error) {
      showError(error, "Operation failed");
      return null;
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/doctors/${id}`);
      toast.success("Doctor deleted successfully");
      load();
    } catch (error) {
      showError(error, "Failed to delete doctor");
    }
  };

  return { doctors, loading, save, remove };
};
