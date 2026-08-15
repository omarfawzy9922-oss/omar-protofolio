"use strict";

const Contact = require("../models/Contact");
const { isDbEnabled } = require("../config/db");
const memory = require("../services/memoryStore");
const { sendContactNotification } = require("../services/email.service");
const { sanitizeText, sanitizeEmail } = require("../utils/sanitize");

/** POST /api/contact — validate + sanitize + store + notify. */
async function createMessage(req, res, next) {
  try {
    const clean = {
      name: sanitizeText(req.body.name, { maxLength: 80 }),
      email: sanitizeEmail(req.body.email),
      projectType: sanitizeText(req.body.projectType, { maxLength: 60 }),
      budget: sanitizeText(req.body.budget, { maxLength: 60 }),
      message: sanitizeText(req.body.message, { multiline: true, maxLength: 2000 }),
    };

    let doc;
    if (isDbEnabled()) {
      doc = await Contact.create({ ...clean, ip: req.ip });
      doc = doc.toObject();
      delete doc.ip;
    } else {
      doc = memory.createMessage(clean);
    }

    // Notification is async but never blocks/fails the response
    sendContactNotification(clean).catch(() => {});

    return res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    return next(err);
  }
}

/** GET /api/messages — admin only. */
async function listMessages(req, res, next) {
  try {
    const messages = isDbEnabled()
      ? await Contact.find({}, "-ip").sort({ createdAt: -1 }).limit(500).lean()
      : memory.listMessages();
    return res.json({ messages });
  } catch (err) {
    return next(err);
  }
}

/** PATCH /api/messages/:id — admin only. */
async function updateStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const doc = isDbEnabled()
      ? await Contact.findByIdAndUpdate(id, { status }, { new: true, select: "-ip" }).lean()
      : memory.updateStatus(id, status);
    if (!doc) return res.status(404).json({ error: "Message not found." });
    return res.json({ ok: true, message: doc });
  } catch (err) {
    return next(err);
  }
}

/** DELETE /api/messages/:id — admin only. */
async function deleteMessage(req, res, next) {
  try {
    const { id } = req.params;
    const removed = isDbEnabled()
      ? (await Contact.findByIdAndDelete(id)) !== null
      : memory.deleteMessage(id);
    if (!removed) return res.status(404).json({ error: "Message not found." });
    return res.json({ ok: true });
  } catch (err) {
    return next(err);
  }
}

module.exports = { createMessage, listMessages, updateStatus, deleteMessage };
