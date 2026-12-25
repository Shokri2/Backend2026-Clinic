import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";

export const useCategories = () => {
  const [categories, setCategories] = useState([]);

  const fetchAllCategories = useCallback(async () => {
    try {
      const res = await api.get("/all-categories");
      setCategories(res.data.categories);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load categories");
    }
  }, []);

  useEffect(() => {
    fetchAllCategories();
  }, [fetchAllCategories]);

  // Returns true when the change was saved
  const run = async (request) => {
    try {
      const res = await request();
      toast.success(res.data.message);
      await fetchAllCategories();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      return false;
    }
  };

  return {
    categories,
    addCategory: (data) => run(() => api.post("/create-category", data)),
    editCategory: (id, data) => run(() => api.put(`/update-category/${id}`, data)),
    deleteCategory: (id) => run(() => api.delete(`/delete-category/${id}`)),
  };
};
