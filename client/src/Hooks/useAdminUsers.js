import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";
import { showError } from "../utils/errors";

export const useAdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/all-users");
      setUsers(data.users || []);
    } catch (error) {
      showError(error, "Failed to load users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // The role has its own endpoint. Returns true when everything was saved.
  const update = async (user, { role, ...details }) => {
    try {
      await api.put(`/update-user/${user._id}`, details);

      if (role !== user.role) {
        await api.put(`/update-user-role/${user._id}`, { role });
      }

      toast.success("User updated successfully");
      load();
      return true;
    } catch (error) {
      showError(error, "Failed to update user");
      return false;
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/delete-user/${id}`);
      toast.success("User deleted successfully");
      load();
    } catch (error) {
      showError(error, "Failed to delete user");
    }
  };

  return { users, loading, update, remove };
};
