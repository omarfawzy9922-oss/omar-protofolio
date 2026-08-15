"use strict";

const jwt = require("jsonwebtoken");
const config = require("../config/env");

const COOKIE_NAME = "omar_session";

/** Issues a signed, HTTP-only session cookie. Token never touches JS. */
function issueSession(res, payload) {
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true, // inaccessible to document.cookie — XSS-safe
    secure: config.isProd, // HTTPS-only in production
    sameSite: "lax", // CSRF mitigation
    path: "/api",
    maxAge: 2 * 60 * 60 * 1000, // 2h, mirrors JWT expiry
  });
  return token;
}

function clearSession(res) {
  res.clearCookie(COOKIE_NAME, { path: "/api" });
}

/** Server-side route protection — verifies the session cookie. */
function requireAuth(req, res, next) {
  const token = req.cookies ? req.cookies[COOKIE_NAME] : undefined;
  if (!token) return res.status(401).json({ error: "Authentication required." });
  try {
    req.admin = jwt.verify(token, config.jwtSecret);
    return next();
  } catch {
    return res.status(401).json({ error: "Session expired — please log in again." });
  }
}

module.exports = { requireAuth, issueSession, clearSession, COOKIE_NAME };
