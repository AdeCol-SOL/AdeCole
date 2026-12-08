require("dotenv").config();

const express = require("express");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { Pool } = require("pg");

const app = express();
const PORT = 3001;

const pool = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD
});

app.use(express.json());
app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "lead-measurement-lab-postgres.html")
  );
});

app.post("/api/leads", async (req, res) => {
  const { submission_id, full_name, email, message } = req.body;

  if (
    !submission_id ||
    !full_name ||
    !email ||
    !message ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submission_id)
  ) {
    return res.status(400).json({
      success: false,
      error: "Valid submission ID and all form fields are required."
    });
}
 try {
    const newLeadId = randomUUID();

    const insertResult = await pool.query(
      `INSERT INTO leads
        (id, submission_id, full_name, email, message)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (submission_id) DO NOTHING
       RETURNING id`,
      [newLeadId, submission_id, full_name, email, message]
    );

    if (insertResult.rows.length > 0) {
      return res.status(201).json({
        success: true,
        lead_id: insertResult.rows[0].id,
        duplicate: false
      });
    }
     const existingResult = await pool.query(
      "SELECT id FROM leads WHERE submission_id = $1",
      [submission_id]
    );

    return res.status(200).json({
      success: true,
      lead_id: existingResult.rows[0].id,
      duplicate: true
    });
    } catch (error) {
    console.error("Database error:", error.message);

    return res.status(500).json({
      success: false,
      error: "Unable to save lead."
    });
  }
});
app.listen(PORT, () => {
  console.log(`PostgreSQL lead server running at http://127.0.0.1:${PORT}`);
});

