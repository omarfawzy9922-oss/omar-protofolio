"use strict";

function notFound(req, res) {
  res.status(404).json({ error: "Route not found." });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  // Production logging — never leak stack traces to clients
  if (status >= 500) {
    console.error(`[${new Date().toISOString()}]`, err.stack || err.message);
  }
  res.status(status).json({
    error: status >= 500 && process.env.NODE_ENV === "production" ? "Internal server error." : err.message,
  });
}

module.exports = { notFound, errorHandler };
