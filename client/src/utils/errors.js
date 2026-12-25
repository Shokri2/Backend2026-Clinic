import toast from "react-hot-toast";

export const showError = (error, fallback) => {
  console.error(fallback, error);
  toast.error(error.response?.data?.message || fallback);
};
