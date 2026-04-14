import express from "express";

import { listSeats } from "../services/bookingService.mjs";

const router = express.Router();

router.get("/seats", async (_req, res) => {
  const seats = await listSeats();
  res.json(seats);
});

export default router;
