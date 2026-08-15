"use strict";

const app = require("./app");
const config = require("./config/env");
const { connectDB } = require("./config/db");

async function main() {
  await connectDB();
  app.listen(config.port, () => {
    console.log(`[server] API running on http://localhost:${config.port} (${config.env})`);
  });
}

main().catch((err) => {
  console.error("[server] Fatal startup error:", err);
  process.exit(1);
});
