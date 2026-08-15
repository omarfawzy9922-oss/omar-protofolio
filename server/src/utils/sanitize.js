"use strict";

/**
 * Input sanitization — strips control characters, collapses whitespace
 * and neutralizes HTML so stored content can never execute in a browser.
 */

const escapeMap = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
};

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => escapeMap[ch]);
}

function sanitizeText(value, { multiline = false, maxLength = 500 } = {}) {
  if (typeof value !== "string") return "";
  let out = value;
  // Remove control chars except \n when multiline
  out = multiline ? out.replace(/[\x00-\x09\x0B-\x1F\x7F]/g, "") : out.replace(/[\x00-\x1F\x7F]/g, "");
  // Collapse excessive whitespace
  out = multiline ? out.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : out.replace(/\s+/g, " ");
  out = out.trim().slice(0, maxLength);
  return escapeHtml(out);
}

function sanitizeEmail(value) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase().replace(/[^a-z0-9@._+-]/g, "").slice(0, 120);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

module.exports = { sanitizeText, sanitizeEmail, EMAIL_REGEX };
