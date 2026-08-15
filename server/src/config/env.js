"use strict";

const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const required = (key) => {
  const v = process.env[key];
  if (!v) throw new Error(`Missing required environment variable: ${key}`);
  return v;
};

const isProd = process.env.NODE_ENV === "production";

// JWT_SECRET is mandatory in production, auto-generated (with a loud warning) in dev
let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  if (isProd) throw new Error("JWT_SECRET is required in production. Generate one and add it to .env");
  jwtSecret = require("crypto").randomBytes(48).toString("hex");
  console.warn("[env] JWT_SECRET not set — generated an ephemeral secret (sessions reset on restart).");
}

const config = {
  env: process.env.NODE_ENV || "development",
  isProd,
  port: parseInt(process.env.PORT || "5000", 10),
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",

  mongoUri: process.env.MONGODB_URI || "",

  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "2h",

  admin: {
    email: (process.env.ADMIN_EMAIL || "").toLowerCase().trim(),
    password: process.env.ADMIN_PASSWORD || "",
  },

  smtp: {
    host: process.env.SMTP_HOST || "",
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    from: process.env.SMTP_FROM || "Portfolio <no-reply@localhost>",
    inbox: process.env.NOTIFY_INBOX || "omarhelal648@gmail.com",
  },
};

if (isProd && (!config.admin.email || !config.admin.password)) {
  throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured in production");
}

module.exports = config;
