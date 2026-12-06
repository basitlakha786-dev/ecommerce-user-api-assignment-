const express = require("express");
const pool = require("./db");

const app = express();
app.use(express.json());

// Create a new user: POST /users
app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, password]
    );

    return res.status(201).json({
      message: "User created successfully",
      user: result.rows[0]
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ message: "Email already exists" });
    }

    console.error("Registration error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = app;
