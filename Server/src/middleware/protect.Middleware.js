import jwt from "jsonwebtoken";
import User from "../model/auth.Model.js";

const getUserFromToken = async (req) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return null;
  }

  let payload;

  try {
    payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
  } catch {
    return null;
  }

  // Read the user on every request, so a deleted account or a changed role
  // takes effect immediately instead of when the token expires.
  const user = await User.findById(payload.id).select("name email role");

  if (!user) {
    return null;
  }

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

export const protect = async (req, res, next) => {
  if (!req.headers.authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const user = await getUserFromToken(req);

  if (!user) {
    return res.status(401).json({ message: "Invalid token" });
  }

  req.user = user;
  next();
};

// For public routes that show extra data to admins
export const optionalAuth = async (req, res, next) => {
  req.user = await getUserFromToken(req);
  next();
};
