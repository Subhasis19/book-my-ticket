import express from "express";

import { mockMovies } from "../data/mockMovies.mjs";

const router = express.Router();

router.get("/movies", (_req, res) => {
  res.json({ movies: mockMovies });
});

export default router;
