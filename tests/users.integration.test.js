const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const pool = require("../src/db");
const app = require("../src/app");

test("POST /users creates a user and stores it in PostgreSQL", async () => {
  const email = `integration-${Date.now()}@example.com`;

  try {
    // Ensure the real PostgreSQL table exists for this integration test.
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      )
    `);

    const response = await request(app)
      .post("/users")
      .send({
        name: "Test User",
        email,
        password: "test-password-123"
      });

    assert.equal(response.status, 201);
    assert.equal(response.body.message, "User created successfully");
    assert.equal(response.body.user.name, "Test User");
    assert.equal(response.body.user.email, email);
    assert.ok(response.body.user.id);

    // Verify the record by querying PostgreSQL directly (not a mock).
    const savedUser = await pool.query(
      "SELECT id, name, email FROM users WHERE email = $1",
      [email]
    );

    assert.equal(savedUser.rowCount, 1);
    assert.equal(savedUser.rows[0].name, "Test User");
    assert.equal(savedUser.rows[0].email, email);
  } finally {
    // Clean up only the test record created by this test.
    await pool.query("DELETE FROM users WHERE email = $1", [email]);
  }
});

test.after(async () => {
  await pool.end();
});
