import jwt from "jsonwebtoken";

import { config } from "../config.mjs";

export function createAuthToken(user) {
  return jwt.sign({ sub: String(user.id) }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

export function verifyAuthToken(token) {
  return jwt.verify(token, config.jwtSecret);
}
