import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";

const showError = (error) =>
  toast.error(error.response?.data?.message || "Something went wrong");

export const useShift = () => {
  const [shifts, setShifts] = useState([]);

  const fetchAllShifts = useCallback(async () => {
    try {
      const res = await api.get("/all-shifts");
      setShifts(res.data.shifts);
    } catch (error) {
      showError(error);
    }
  }, []);

  const fetchEmployeeShifts = useCallback(async (id) => {
    try {
      const res = await api.get(`/employee-shift/${id}`);
      setShifts(res.data.shifts);
    } catch (error) {
      showError(error);
    }
  }, []);

  // Returns true when the change was saved
  const run = async (request) => {
    try {
      const res = await request();
      toast.success(res.data.message);
      return true;
    } catch (error) {
      showError(error);
      return false;
    }
  };

  return {
    shifts,
    fetchAllShifts,
    fetchEmployeeShifts,
    addShift: (data) => run(() => api.post("/create-shift", data)),
    updateShift: (id, data) => run(() => api.put(`/update-shift/${id}`, data)),
    deleteShift: (id) => run(() => api.delete(`/delete-shift/${id}`)),
  };
};
