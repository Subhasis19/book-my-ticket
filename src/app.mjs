import { join } from "node:path";

import cors from "cors";
import express from "express";

import { errorHandler, notFoundHandler } from "./lib/errors.mjs";
import { authenticateUser } from "./middleware/auth.mjs";
import authRoutes from "./routes/authRoutes.mjs";
import bookingRoutes, { legacyBookSeatHandler } from "./routes/bookingRoutes.mjs";
import movieRoutes from "./routes/movieRoutes.mjs";
import seatRoutes from "./routes/seatRoutes.mjs";

export function createApp({ staticDir }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.sendFile(join(staticDir, "index.html"));
  });

  app.use("/auth", authRoutes);
  app.use(movieRoutes);
  app.use(seatRoutes);
  app.use("/bookings", bookingRoutes);
  app.put("/:id/:name", authenticateUser, legacyBookSeatHandler);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
