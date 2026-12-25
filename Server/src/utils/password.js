import crypto from "crypto";
import bcrypt from "bcrypt";

export const hashPassword = (password) => bcrypt.hash(password, 10);

export const generatePassword = () => crypto.randomBytes(9).toString("base64url");
