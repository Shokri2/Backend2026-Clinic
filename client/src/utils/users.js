export const ROLE_LABELS = {
  user: "Patient",
  doctor: "Doctor",
  admin: "Administrator",
};

export const filterUsers = (users, search, role) => {
  const text = search.toLowerCase().trim();

  return users.filter((user) => {
    const matchesText = [user.name, user.email].some((value) =>
      (value || "").toLowerCase().includes(text),
    );

    return matchesText && (role === "all" || user.role === role);
  });
};

// Returns the first problem in the edit form, or null
export const validateUser = ({ name, email, password }) => {
  if (!name.trim()) return "Name is required";
  if (!email.trim()) return "Email is required";
  if (password && password.length < 8) {
    return "Password must be at least 8 characters";
  }

  return null;
};
