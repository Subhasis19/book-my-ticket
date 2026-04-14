import { verifyAuthToken } from "../lib/auth.mjs";
import { ApiError } from "../lib/errors.mjs";
import { findUserById } from "../services/userService.mjs";

export async function authenticateUser(req, _res, next) {
  try {
    const authorization = req.get("authorization");

    if (!authorization) {
      throw new ApiError(401, "Authentication required");
    }

    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
      throw new ApiError(401, "Invalid authorization header");
    }

    const payload = verifyAuthToken(token);
    const userId = Number(payload.sub);

    if (!Number.isInteger(userId)) {
      throw new ApiError(401, "Invalid or expired token");
    }

    const user = await findUserById(userId);

    if (!user) {
      throw new ApiError(401, "Invalid or expired token");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
      next(new ApiError(401, "Invalid or expired token"));
      return;
    }

    next(error);
  }
}
