// backend/controllers/reportController.js
const Report = require("../models/Report");
const { analyzeReport } = require("../ai/gemini");

exports.createReport = async (req, res) => {
  try {
    console.log("📥 Incoming request body:", req.body);
    const { title, description, location, imageUrl } = req.body;

    if (!title || !description) {
      console.log("❌ Validation failed: title or description missing");
      return res.status(400).json({ success: false, message: "Title & description required" });
    }

    console.log("📡 Calling AI for description:", description);
    const aiResult = await analyzeReport(description);
    console.log("📡 AI result:", aiResult);

    const newReport = new Report({
      title,
      description,
      location,
      imageUrl,
      type: aiResult.type,
      severity: aiResult.severity,
      summary: aiResult.summary,
    });

    await newReport.save();
    console.log("✅ Report saved:", newReport);

    res.status(201).json({ success: true, report: newReport });
  } catch (err) {
    console.error("❌ Error creating report:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    console.log("✅ Fetched reports:", reports.length);
    res.json({ success: true, reports });
  } catch (err) {
    console.error("❌ Error fetching reports:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};