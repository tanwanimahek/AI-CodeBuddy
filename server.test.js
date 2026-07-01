// server.test.js — Unit Tests for AI CodeBuddy Backend
// Run with: npm test
// Uses Node.js built-in test runner (no extra packages needed)

import { describe, it, before, after } from "node:test";
import assert from "node:assert";

const BASE_URL = "http://localhost:3000";

// ─── Helper ───────────────────────────────────────────────
async function post(path, body) {
  return fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function get(path) {
  return fetch(`${BASE_URL}${path}`);
}

async function del(path) {
  return fetch(`${BASE_URL}${path}`, { method: "DELETE" });
}

// ─── Tests ────────────────────────────────────────────────

describe("API — /api/ask", () => {

  it("should return 400 if question is missing", async () => {
    const res  = await post("/api/ask", {});
    const data = await res.json();
    assert.strictEqual(res.status, 400);
    assert.ok(data.error, "Should have an error message");
  });

  it("should return 400 if question is empty string", async () => {
    const res  = await post("/api/ask", { question: "   " });
    const data = await res.json();
    assert.strictEqual(res.status, 400);
    assert.ok(data.error);
  });

  it("should return 200 and an answer for a valid coding question", async () => {
    const res  = await post("/api/ask", { question: "What is a variable in programming?" });
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.ok(data.answer, "Should have an answer field");
    assert.ok(typeof data.answer === "string", "Answer should be a string");
    assert.ok(data.answer.length > 0, "Answer should not be empty");
  });

});

describe("API — /api/history", () => {

  const testUID = `test-user-${Date.now()}`;

  it("should return empty history for new user", async () => {
    const res  = await get(`/api/history/${testUID}`);
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.ok(Array.isArray(data.history), "History should be an array");
    assert.strictEqual(data.history.length, 0, "New user should have empty history");
  });

  it("should save a question to history", async () => {
    const res  = await post("/api/history", {
      uid:      testUID,
      question: "What is recursion?"
    });
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.total, 1);
  });

  it("should retrieve saved question from history", async () => {
    const res  = await get(`/api/history/${testUID}`);
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.history.length, 1);
    assert.strictEqual(data.history[0].question, "What is recursion?");
    assert.ok(data.history[0].timestamp, "Should have timestamp");
  });

  it("should save multiple questions", async () => {
    await post("/api/history", { uid: testUID, question: "Explain binary search" });
    await post("/api/history", { uid: testUID, question: "What is a linked list?" });
    const res  = await get(`/api/history/${testUID}`);
    const data = await res.json();
    assert.strictEqual(data.history.length, 3);
  });

  it("should return 400 if uid is missing", async () => {
    const res  = await post("/api/history", { question: "test" });
    const data = await res.json();
    assert.strictEqual(res.status, 400);
    assert.ok(data.error);
  });

  it("should return 400 if question is missing", async () => {
    const res  = await post("/api/history", { uid: testUID });
    const data = await res.json();
    assert.strictEqual(res.status, 400);
    assert.ok(data.error);
  });

  it("should clear history for a user", async () => {
    const res  = await del(`/api/history/${testUID}`);
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.success, true);
  });

  it("should have empty history after clearing", async () => {
    const res  = await get(`/api/history/${testUID}`);
    const data = await res.json();
    assert.strictEqual(data.history.length, 0);
  });

});

describe("API — Rate Limiting", () => {

  it("should return 429 after exceeding /api/ask rate limit", async () => {
    // Send 11 requests quickly (limit is 10 per minute)
    let lastRes;
    for (let i = 0; i < 11; i++) {
      lastRes = await post("/api/ask", { question: "test" });
    }
    // At least the last one should be rate limited
    assert.strictEqual(lastRes.status, 429);
    const data = await lastRes.json();
    assert.ok(data.error.includes("Too many requests"));
    assert.ok(data.retryAfter > 0, "Should include retryAfter seconds");
  });

});

describe("API — 404 Handler", () => {

  it("should return 404 for unknown routes", async () => {
    const res = await get("/api/nonexistent-route");
    // Our 404 handler serves the HTML page
    assert.strictEqual(res.status, 404);
  });

});

describe("Static Files", () => {

  it("should serve index.html at root", async () => {
    const res = await get("/");
    assert.strictEqual(res.status, 200);
    const text = await res.text();
    assert.ok(text.includes("AI CodeBuddy"), "Should serve the dashboard page");
  });

  it("should serve favicon.svg", async () => {
    const res = await get("/favicon.svg");
    assert.strictEqual(res.status, 200);
    assert.ok(res.headers.get("content-type").includes("svg"));
  });

  it("should serve theme.css", async () => {
    const res = await get("/theme.css");
    assert.strictEqual(res.status, 200);
  });

});