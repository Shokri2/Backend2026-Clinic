import express from "express";
import { register, login } from "../controller/auth.Controller.js";
import { createAuthLimiter } from "../middleware/rateLimit.middleware.js";

const route = express.Router();

const limit = Number(process.env.AUTH_RATE_LIMIT) || 20;

route.post("/auth/register", createAuthLimiter(limit), register);
route.post("/auth/login", createAuthLimiter(limit), login);

export default route;
