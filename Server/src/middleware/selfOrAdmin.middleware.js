// Allows admins, or the user whose id is in the URL
export const selfOrAdmin = (param = "id") => {
  return (req, res, next) => {
    if (req.user.role === "admin" || req.user.id === req.params[param]) {
      return next();
    }

    return res.status(403).json({ message: "not allowed" });
  };
};
