"use strict";

const config = require("../config/env");

let transporter = null;

function getTransporter() {
  if (!config.smtp.host || !config.smtp.user || !config.smtp.pass) return null;
  if (!transporter) {
    const nodemailer = require("nodemailer");
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: { user: config.smtp.user, pass: config.smtp.pass },
    });
  }
  return transporter;
}

/**
 * Sends a contact notification email. Fire-and-forget: failures are
 * logged but never break the API response or leak SMTP details.
 */
async function sendContactNotification(contact) {
  const tx = getTransporter();
  if (!tx) {
    console.log(`[mail] SMTP not configured — contact stored only (${contact.email})`);
    return;
  }
  try {
    await tx.sendMail({
      from: config.smtp.from,
      to: config.smtp.inbox,
      replyTo: contact.email,
      subject: `New project inquiry — ${contact.name}`,
      text: [
        `Name: ${contact.name}`,
        `Email: ${contact.email}`,
        `Project type: ${contact.projectType}`,
        `Budget: ${contact.budget}`,
        "",
        contact.message,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[mail] Failed to send notification:", err.message);
  }
}

module.exports = { sendContactNotification };
