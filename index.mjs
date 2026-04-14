import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { createApp } from "./src/app.mjs";
import { config } from "./src/config.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = createApp({ staticDir: __dirname });

app.listen(config.port, () => {
  console.log(`Server starting on port: ${config.port}`);
});
