// server.js — AI CodeBuddy Backend
import express    from "express";
import cors       from "cors";
import fetch      from "node-fetch";
import dotenv     from "dotenv";
import fs         from "fs";
import path       from "path";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app       = express();
const PORT      = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(join(__dirname, "public")));

// ─── Rate Limiter (no extra package needed) ────────────────
// Stores: { ip: { count, resetTime } }
const rateLimitMap = new Map();

const RATE_LIMIT = {
  windowMs:  60 * 1000,  // 1 minute window
  maxAsk:    10,         // max 10 AI questions per minute per IP
  maxHistory: 30,        // max 30 history requests per minute per IP
};

function rateLimit(maxRequests) {
  return (req, res, next) => {
    const ip  = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const key = `${ip}:${req.path}`;
    const now = Date.now();

    if (!rateLimitMap.has(key)) {
      rateLimitMap.set(key, { count: 1, resetTime: now + RATE_LIMIT.windowMs });
      return next();
    }

    const entry = rateLimitMap.get(key);

    // Reset window if expired
    if (now > entry.resetTime) {
      entry.count     = 1;
      entry.resetTime = now + RATE_LIMIT.windowMs;
      return next();
    }

    // Check limit
    if (entry.count >= maxRequests) {
      const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
      return res.status(429).json({
        error: `Too many requests. Please wait ${retryAfter} seconds before trying again.`,
        retryAfter
      });
    }

    entry.count++;
    next();
  };
}

// Clean up old entries every 5 minutes to prevent memory leak
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) rateLimitMap.delete(key);
  }
}, 5 * 60 * 1000);

// ─── History File ──────────────────────────────────────────
const DATA_DIR     = join(__dirname, "data");
const HISTORY_FILE = join(DATA_DIR, "history.json");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(HISTORY_FILE)) fs.writeFileSync(HISTORY_FILE, JSON.stringify({}));

function readHistory() {
  try { return JSON.parse(fs.readFileSync(HISTORY_FILE, "utf8")); }
  catch { return {}; }
}
function writeHistory(data) {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(data, null, 2));
}

// ─── History Routes ────────────────────────────────────────
app.get("/api/history/:uid", rateLimit(RATE_LIMIT.maxHistory), (req, res) => {
  const all     = readHistory();
  const history = all[req.params.uid] || [];
  res.json({ history });
});

app.post("/api/history", rateLimit(RATE_LIMIT.maxHistory), (req, res) => {
  const { uid, question } = req.body;
  if (!uid || !question) return res.status(400).json({ error: "uid and question required" });
  const all = readHistory();
  if (!all[uid]) all[uid] = [];
  all[uid].push({ question, timestamp: new Date().toISOString() });
  if (all[uid].length > 200) all[uid] = all[uid].slice(-200);
  writeHistory(all);
  res.json({ success: true, total: all[uid].length });
});

app.delete("/api/history/:uid", rateLimit(RATE_LIMIT.maxHistory), (req, res) => {
  const all = readHistory();
  all[req.params.uid] = [];
  writeHistory(all);
  res.json({ success: true });
});

// ─── Gemini Proxy (rate limited) ──────────────────────────
app.post("/api/ask", rateLimit(RATE_LIMIT.maxAsk), async (req, res) => {
  const { question } = req.body;
  if (!question || typeof question !== "string" || !question.trim())
    return res.status(400).json({ error: "Question is required." });

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY)
    return res.status(500).json({ error: "Server misconfiguration." });

  const MODEL   = "gemini-2.5-flash";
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
      return res.status(geminiRes.status).json({ error: errData?.error?.message || geminiRes.statusText });
    }
    const data = await geminiRes.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
    if (!text) return res.status(502).json({ error: "Empty response from Gemini." });
    res.json({ answer: text });
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ error: "Failed to reach Gemini API." });
  }
});

// ─── 404 Handler ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).sendFile(join(__dirname, "public", "404.html"));
});

app.listen(PORT, () =>
  console.log(`✅ AI CodeBuddy server running at http://localhost:${PORT}`)
);