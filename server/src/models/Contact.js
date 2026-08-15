"use strict";

const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    projectType: { type: String, required: true, trim: true, maxlength: 60 },
    budget: { type: String, required: true, trim: true, maxlength: 60 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ["new", "read"], default: "new" },
    ip: { type: String, select: false }, // stored for abuse review, never returned
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
