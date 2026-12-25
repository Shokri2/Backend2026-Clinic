import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";
import { showError } from "../utils/errors";

export const useAdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/services");
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      showError(error, "Failed to load services");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Adds a service, or updates it when there is an id. Returns true when saved.
  const save = async (service, id) => {
    try {
      if (id) await api.put(`/services/${id}`, service);
      else await api.post("/services", service);

      toast.success(`Service ${id ? "updated" : "added"} successfully`);
      load();
      return true;
    } catch (error) {
      showError(error, "Operation failed");
      return false;
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      toast.success("Service deleted successfully");
      load();
    } catch (error) {
      showError(error, "Failed to delete service");
    }
  };

  return { services, loading, save, remove };
};
