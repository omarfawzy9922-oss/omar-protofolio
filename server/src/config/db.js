"use strict";

const mongoose = require("mongoose");
const config = require("./env");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

let connected = false;

/**
 * Connects to MongoDB when MONGODB_URI is configured and seeds the
 * initial admin account from environment variables. When no URI is
 * provided the API gracefully falls back to an in-memory store so the
 * project still runs end-to-end in development.
 */
async function connectDB() {
  if (!config.mongoUri) {
    console.warn("[db] MONGODB_URI not set — using in-memory storage (fine for dev, not production).");
    return;
  }
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
    connected = true;
    console.log("[db] MongoDB connected");
    await seedAdmin();
  } catch (err) {
    console.error("[db] MongoDB connection failed — falling back to in-memory storage:", err.message);
  }
}

function isDbEnabled() {
  return connected;
}

/** Creates or updates the bootstrap admin defined by env credentials. */
async function seedAdmin() {
  if (!config.admin.email || !config.admin.password) return;
  const hash = await bcrypt.hash(config.admin.password, 12);
  await Admin.findOneAndUpdate(
    { email: config.admin.email },
    { email: config.admin.email, passwordHash: hash },
    { upsert: true, new: true }
  );
  console.log(`[db] Admin account ready: ${config.admin.email}`);
}

module.exports = { connectDB, isDbEnabled };
