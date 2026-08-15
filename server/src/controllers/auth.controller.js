"use strict";

const bcrypt = require("bcryptjs");
const config = require("../config/env");
const Admin = require("../models/Admin");
const { isDbEnabled } = require("../config/db");
const { issueSession, clearSession } = require("../middleware/auth.middleware");

// Hash the env-configured bootstrap password once at boot (no-DB mode)
const bootstrapHash = config.admin.password
  ? bcrypt.hashSync(config.admin.password, 12)
  : null;

/** POST /api/auth/login — rate-limited, constant-response login. */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const normalized = String(email).toLowerCase().trim();

    let ok = false;
    if (isDbEnabled()) {
      const admin = await Admin.findOne({ email: normalized });
      if (admin && (await admin.comparePassword(password))) ok = true;
    } else if (bootstrapHash && normalized === config.admin.email) {
      if (bcrypt.compareSync(password, bootstrapHash)) ok = true;
    }

    if (!ok) {
      // Uniform error — never reveal whether the account exists
      return res.status(401).json({ error: "Invalid email or password." });
    }

    issueSession(res, { sub: normalized, role: "admin" });
    return res.json({ ok: true, email: normalized });
  } catch (err) {
    return next(err);
  }
}

/** POST /api/auth/logout */
async function logout(req, res) {
  clearSession(res);
  return res.json({ ok: true });
}

/** GET /api/auth/me — session probe for the admin dashboard. */
async function me(req, res) {
  return res.json({ ok: true, email: req.admin.sub });
}

module.exports = { login, logout, me };
