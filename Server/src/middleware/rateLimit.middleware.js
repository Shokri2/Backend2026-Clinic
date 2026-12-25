import { rateLimit } from "express-rate-limit";

export const createAuthLimiter = (limit = 20) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again later." },
  });
