"use strict";

const express = require("express");
const { login, logout, me } = require("../controllers/auth.controller");
const { validateLogin } = require("../middleware/validate");
const { authLimiter, apiLimiter } = require("../middleware/rateLimiters");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/login", apiLimiter, authLimiter, validateLogin, login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);

module.exports = router;
