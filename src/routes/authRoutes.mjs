import bcrypt from "bcryptjs";
import express from "express";

import { createAuthToken } from "../lib/auth.mjs";
import { ApiError } from "../lib/errors.mjs";
import { authenticateUser } from "../middleware/auth.mjs";
import {
  createUser,
  findUserByEmail,
  findUserByEmailWithPassword,
  toPublicUser,
} from "../services/userService.mjs";

const router = express.Router();

function sanitizeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function validateCredentials({ name, email, password }, mode) {
  const sanitizedName = sanitizeString(name);
  const sanitizedEmail = sanitizeString(email).toLowerCase();
  const rawPassword = typeof password === "string" ? password : "";

  if (mode === "register" && !sanitizedName) {
    throw new ApiError(400, "Name is required");
  }

  if (!sanitizedEmail || !rawPassword) {
    throw new ApiError(400, "Email and password are required");
  }

  if (!/^\S+@\S+\.\S+$/.test(sanitizedEmail)) {
    throw new ApiError(400, "A valid email is required");
  }

  if (rawPassword.length < 6) {
    throw new ApiError(400, "Password must be at least 6 characters long");
  }

  return {
    name: sanitizedName,
    email: sanitizedEmail,
    password: rawPassword,
  };
}

router.post("/register", async (req, res) => {
  const { name, email, password } = validateCredentials(req.body ?? {}, "register");

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new ApiError(409, "User already exists with this email");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  let user;

  try {
    user = await createUser({ name, email, passwordHash });
  } catch (error) {
    if (error?.code === "23505") {
      throw new ApiError(409, "User already exists with this email");
    }

    throw error;
  }

  const token = createAuthToken(user);

  res.status(201).json({
    token,
    user: toPublicUser(user),
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = validateCredentials(req.body ?? {}, "login");
  const user = await findUserByEmailWithPassword(email);

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = createAuthToken(user);

  res.json({
    token,
    user: toPublicUser(user),
  });
});

router.get("/me", authenticateUser, async (req, res) => {
  res.json({
    user: req.user,
  });
});

export default router;
