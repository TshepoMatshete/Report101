// backend/models/Report.js
const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  imageUrl: String,
  status: { type: String, default: "pending" }, // pending | in_progress | resolved
  type: String,        // AI-classified issue type
  severity: Number,    // AI-prioritized severity (0-10)
  summary: String,     // AI summary
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Report", reportSchema);
