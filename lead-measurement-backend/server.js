const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10kb" }));

// Serve only the lead measurement lab page.
app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "lead-measurement-lab.html")
  );
});

// Receive and validate test enquiries.
app.post("/api/leads", async (req, res) => {
  const { submission_id, full_name, email, message } = req.body || {};

  if (
    typeof submission_id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submission_id) ||
    typeof full_name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !full_name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please complete all required fields."
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address."
    });
  }

  const lead = {
    id: randomUUID(),
    submission_id: submission_id,
    full_name: full_name.trim(),
    email: email.trim(),
    message: message.trim(),
    received_at: new Date().toISOString()
  };

  try {
    const filePath = path.join(__dirname, "leads.jsonl");
    let existingRecords = "";

try {
  existingRecords = await fs.readFile(filePath, "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const existingLead = existingRecords
  .split("\n")
  .filter(Boolean)
  .map(line => JSON.parse(line))
  .find(record => record.submission_id === submission_id);

if (existingLead) {
  return res.status(200).json({
    success: true,
    lead_id: existingLead.id,
    duplicate: true
  });
}

    await fs.appendFile(
      filePath,
      JSON.stringify(lead) + "\n",
      "utf8"
    );

    return res.status(201).json({
      success: true,
      lead_id: lead.id
    });
  } catch (error) {
    console.error("Lead storage failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "The enquiry could not be saved."
    });
  }
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Lead measurement backend running at http://127.0.0.1:${PORT}`);
});