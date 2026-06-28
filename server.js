// server.js — AI CodeBuddy Backend Proxy
// Hides your Gemini API key from the frontend
//
// SETUP:
//   1. npm install express cors node-fetch dotenv
//   2. Create a .env file with:  GEMINI_API_KEY=your_key_here
//   3. node server.js
//   4. Your frontend calls http://localhost:3000/api/ask instead of Gemini directly

import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve your HTML files statically (put all .html files in a /public folder)
import { fileURLToPath } from "url";
import { dirname, join } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static(join(__dirname, "public")));

// ─── Proxy Route ──────────────────────────────────────────────────────────────
app.post("/api/ask", async (req, res) => {
  const { question } = req.body;

  if (!question || typeof question !== "string" || question.trim() === "") {
    return res.status(400).json({ error: "Question is required." });
  }

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY not set in .env");
    return res.status(500).json({ error: "Server misconfiguration." });
  }

  const MODEL = "gemini-2.5-flash";
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const systemInstruction =
    "You are a Coding Instructor who answers only coding-related problems. " +
    "If the user asks anything unrelated to coding, reply rudely. " +
    "For coding questions, respond in a detailed and clear manner.";

  const body = {
    contents: [{ role: "user", parts: [{ text: question }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
  };

  try {
    const geminiRes = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!geminiRes.ok) {
      const errData = await geminiRes.json().catch(() => ({}));
      const msg = errData?.error?.message || geminiRes.statusText;
      return res.status(geminiRes.status).json({ error: msg });
    }

    const data = await geminiRes.json();
    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ?? null;

    if (!text) {
      return res.status(502).json({ error: "Empty response from Gemini." });
    }

    res.json({ answer: text });
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ error: "Failed to reach Gemini API." });
  }
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).sendFile(join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () =>
  console.log(`✅ AI CodeBuddy server running at http://localhost:${PORT}`)
);