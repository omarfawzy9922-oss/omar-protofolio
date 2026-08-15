"use strict";

/**
 * In-memory fallback storage — used only when MONGODB_URI is not
 * configured, so the API works out of the box in development.
 * Never used in production (config forbids missing DB there via docs).
 */

const crypto = require("crypto");

const messages = new Map();
let seq = 0;

function createMessage(data) {
  const id = `mem_${Date.now()}_${seq++}_${crypto.randomBytes(4).toString("hex")}`;
  const doc = { _id: id, ...data, status: "new", createdAt: new Date().toISOString() };
  messages.set(id, doc);
  return doc;
}

function listMessages() {
  return [...messages.values()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function updateStatus(id, status) {
  const doc = messages.get(id);
  if (!doc) return null;
  doc.status = status;
  return doc;
}

function deleteMessage(id) {
  return messages.delete(id);
}

module.exports = { createMessage, listMessages, updateStatus, deleteMessage };
