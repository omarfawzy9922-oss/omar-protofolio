"use strict";

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const config = require("./config/env");
const { apiLimiter } = require("./middleware/rateLimiters");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const contactRoutes = require("./routes/contact.routes");
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

// ── Security headers ────────────────────────────────────────
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false, // pure JSON API, no HTML served
  })
);

// ── CORS — single allow-listed origin, credentials enabled ──
app.use(
  cors({
    origin: [config.clientOrigin],
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  })
);

// ── Body parsing — hard size limit ──────────────────────────
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// ── Request logging (production-safe) ───────────────────────
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    if (req.path === "/api/health") return;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

// ── Routes ──────────────────────────────────────────────────
app.get("/api/health", (req, res) => res.json({ ok: true, uptime: process.uptime() }));
app.use("/api", apiLimiter);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", adminRoutes);

// ── 404 + error handling ────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
