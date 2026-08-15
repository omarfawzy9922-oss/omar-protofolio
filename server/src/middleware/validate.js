"use strict";

const { EMAIL_REGEX } = require("../utils/sanitize");

const PROJECT_TYPES = new Set([
  "Website",
  "E-Commerce",
  "Full-Stack App",
  "Interactive Experience",
  "Other",
]);

const BUDGETS = new Set(["< $500", "$500 — $1,000", "$1,000 — $3,000", "$3,000+"]);

/** Server-side validation for the contact payload. */
function validateContact(req, res, next) {
  const { name, email, projectType, budget, message } = req.body || {};

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
    return res.status(422).json({ error: "Name must be between 2 and 80 characters." });
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email) || email.length > 120) {
    return res.status(422).json({ error: "Please provide a valid email address." });
  }
  if (typeof projectType !== "string" || !PROJECT_TYPES.has(projectType)) {
    return res.status(422).json({ error: "Invalid project type." });
  }
  if (typeof budget !== "string" || !BUDGETS.has(budget)) {
    return res.status(422).json({ error: "Invalid budget range." });
  }
  if (typeof message !== "string" || message.trim().length < 10 || message.trim().length > 2000) {
    return res.status(422).json({ error: "Message must be between 10 and 2000 characters." });
  }
  return next();
}

/** Login payload validation. */
function validateLogin(req, res, next) {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || !EMAIL_REGEX.test(email)) {
    return res.status(422).json({ error: "Invalid email or password." });
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    return res.status(422).json({ error: "Invalid email or password." });
  }
  return next();
}

/** Message status update validation. */
function validateStatusUpdate(req, res, next) {
  const { status } = req.body || {};
  if (status !== "new" && status !== "read") {
    return res.status(422).json({ error: "Status must be 'new' or 'read'." });
  }
  return next();
}

module.exports = { validateContact, validateLogin, validateStatusUpdate };
