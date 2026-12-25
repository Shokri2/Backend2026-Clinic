export const MIN_PRICE = 20;
export const MAX_PRICE = 50;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the first problem in the doctor form, or null
export const validateDoctor = ({ name, email, department, experience, price }) => {
  if (!name.trim()) return "Doctor name is required";
  if (!email.trim()) return "Doctor email is required";
  if (!department.trim()) return "Department is required";

  if (experience === "" || Number(experience) < 0) {
    return "Please enter valid experience";
  }

  if (price === "" || Number(price) < MIN_PRICE || Number(price) > MAX_PRICE) {
    return `Price must be between ${MIN_PRICE} and ${MAX_PRICE}`;
  }

  if (!EMAIL.test(email.trim())) return "Please enter a valid email";

  return null;
};
