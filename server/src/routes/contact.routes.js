"use strict";

const express = require("express");
const { createMessage } = require("../controllers/contact.controller");
const { validateContact } = require("../middleware/validate");
const { contactLimiter } = require("../middleware/rateLimiters");

const router = express.Router();

/**
 * POST /api/contact
 * Public endpoint — validated, sanitized, rate-limited.
 */
router.post("/", contactLimiter, validateContact, createMessage);

module.exports = router;
