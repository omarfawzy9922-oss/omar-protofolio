"use strict";

const express = require("express");
const { listMessages, updateStatus, deleteMessage } = require("../controllers/contact.controller");
const { validateStatusUpdate } = require("../middleware/validate");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

/**
 * Message management — every route is protected server-side.
 * Hiding the frontend view is never the only barrier.
 */
router.get("/messages", requireAuth, listMessages);
router.patch("/messages/:id", requireAuth, validateStatusUpdate, updateStatus);
router.delete("/messages/:id", requireAuth, deleteMessage);

module.exports = router;
