import pg from "pg";

import { config } from "../config.mjs";

const pool = new pg.Pool(config.db);

export default pool;
