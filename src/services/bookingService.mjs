import pool from "../db/pool.mjs";
import { ApiError } from "../lib/errors.mjs";

export async function listSeats() {
  const result = await pool.query(
    "SELECT id, name, isbooked FROM seats ORDER BY id ASC",
  );

  return result.rows;
}

export async function listBookingsForUser(userId) {
  const result = await pool.query(
    "SELECT id, name, isbooked FROM seats WHERE booked_by_user_id = $1 ORDER BY id ASC",
    [userId],
  );

  return result.rows;
}

export async function bookSeatForUser({ seatId, user }) {
  const client = await pool.connect();
  let transactionStarted = false;

  try {
    await client.query("BEGIN");
    transactionStarted = true;

    const seatResult = await client.query(
      "SELECT id, isbooked FROM seats WHERE id = $1 FOR UPDATE",
      [seatId],
    );

    if (seatResult.rowCount === 0) {
      throw new ApiError(404, "Seat not found");
    }

    if (seatResult.rows[0].isbooked) {
      throw new ApiError(409, "Seat already booked");
    }

    const updateResult = await client.query(
      "UPDATE seats SET isbooked = 1, name = $2, booked_by_user_id = $3 WHERE id = $1 RETURNING id, isbooked, name",
      [seatId, user.name, user.id],
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return updateResult.rows[0];
  } catch (error) {
    if (transactionStarted) {
      await client.query("ROLLBACK");
    }

    throw error;
  } finally {
    client.release();
  }
}
