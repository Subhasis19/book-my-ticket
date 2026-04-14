import express from "express";

import { ApiError } from "../lib/errors.mjs";
import { authenticateUser } from "../middleware/auth.mjs";
import { bookSeatForUser, listBookingsForUser } from "../services/bookingService.mjs";

const router = express.Router();

function parseSeatId(value) {
  const seatId = Number.parseInt(value, 10);

  if (!Number.isInteger(seatId) || seatId <= 0) {
    throw new ApiError(400, "A valid seatId is required");
  }

  return seatId;
}

router.post("/", authenticateUser, async (req, res) => {
  const seatId = parseSeatId(req.body?.seatId);
  const seat = await bookSeatForUser({ seatId, user: req.user });

  res.status(201).json({ seat });
});

router.get("/me", authenticateUser, async (req, res) => {
  const bookings = await listBookingsForUser(req.user.id);
  res.json({ bookings });
});

export async function legacyBookSeatHandler(req, res) {
  const seatId = parseSeatId(req.params.id);
  const seat = await bookSeatForUser({ seatId, user: req.user });

  res.json({ seat });
}

export default router;
