"use strict";

const rateLimit = require("express-rate-limit");

const baseOptions = {
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests — please slow down." },
};

/** General API limiter */
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300, ...baseOptions });

/** Contact form — tight limit to prevent spam floods */
const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, ...baseOptions });

/** Login brute-force protection */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  skipSuccessfulRequests: true,
  ...baseOptions,
  message: { error: "Too many login attempts — try again later." },
});

module.exports = { apiLimiter, contactLimiter, authLimiter };
