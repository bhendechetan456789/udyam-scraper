const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_PZXsua7AI6qw@ep-shiny-fire-a15abfpa-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require",
  ssl: { rejectUnauthorized: false },
});

app.post("/submit", async (req, res) => {
  try {
    const {
      aadhaar_number,
      owner_name,
      declaration,
      pan_number,
      full_name,
      email,
      mobile,
    } = req.body;
    await pool.query(
      `INSERT INTO udyam_datas (aadhaar_number, owner_name, declaration, pan_number, full_name, email, mobile)
   VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        aadhaar_number,
        owner_name,
        declaration,
        pan_number,
        full_name,
        email,
        mobile,
      ]
    );

    res.json({ message: "Form data saved successfully in database!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(8080, () => console.log("Server running on http://localhost:8080"));
