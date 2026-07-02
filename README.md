# 🤖 AI CodeBuddy — Your Personal AI-Powered Coding Tutor

> A full-stack AI coding assistant powered by **Google Gemini 2.5 Flash**, with Firebase Authentication, secure Node.js backend, interactive DSA playground, server-side history, rate limiting, and 16 passing unit tests.

## 🌐 Live Demo
👉 **[https://ai-codebuddy-production.up.railway.app](https://ai-codebuddy-production.up.railway.app)**

---

## ✨ Features

- 🤖 **AI Chatbot** — Ask any coding question, get detailed explanations powered by Gemini 2.5 Flash
- 🔐 **Secure Backend Proxy** — API key hidden server-side using Node.js/Express, never exposed to client
- 🔑 **Firebase Authentication** — Real login/signup with email+password and Google Sign-In, password reset via email
- 🌙 **Dark / Light Mode** — Theme toggle that persists across all pages
- 📊 **Sorting Visualizer** — Animate Bubble, Selection, Insertion, Merge & Quick Sort with pause/resume, live stats and complexity info
- 🧱 **Stack Playground** — Push, pop, peek with real-time animation and operation log
- 🔄 **Queue Simulator** — Enqueue, dequeue with FIFO animation, front/rear pointers and operation log
- 🧠 **AI Code Explainer** — Paste any code and get explanation, complexity analysis, bug detection or optimization — 4 modes powered by Gemini
- 📚 **Tutorials Page** — Step-by-step guides with progress tracking for different skill levels
- 📜 **Question History** — Saved server-side per user with timestamps, search and PDF export
- 👤 **Profile Page** — Avatar upload, editable fields, DSA progress bars, profile completion tracker
- ⚙️ **Settings** — Change password, update account info, theme toggle, notification preferences
- 🍞 **Toast Notifications** — Smooth popup toasts replacing all browser alerts
- 💀 **Skeleton Loaders** — Shimmer loading effect while AI generates response
- 📱 **Responsive Design** — Mobile hamburger menu, works across all screen sizes
- 🎬 **Page Transitions** — Smooth fade animations between pages
- 🚫 **404 Page** — Custom not-found page with auto-redirect countdown
- ⚡ **Rate Limiting** — 10 AI requests per minute per IP, prevents API abuse
- 🧪 **Unit Tests** — 16 passing tests covering all API routes using Node.js built-in test runner
- 🎨 **Custom Favicon** — Robot icon across all pages and devices

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Backend | Node.js, Express.js |
| AI Model | Google Gemini 2.5 Flash (via REST API) |
| Authentication | Firebase Auth (Email/Password + Google) |
| Deployment | Railway |
| History Storage | Server-side JSON file per user |
| PDF Export | jsPDF |
| Testing | Node.js built-in test runner |

---

## 📂 Project Structure

```
📁 AI-CodeBuddy/
├── 📄 server.js                    ← Express backend + API proxy + rate limiting
├── 📄 server.test.js               ← 16 unit tests (npm test)
├── 📄 package.json
├── 📄 .env                         ← API key (never committed)
├── 📄 .gitignore
├── 📁 data/
│   └── 📄 history.json             ← Server-side history per user
└── 📁 public/
    ├── 📄 index.html               ← Dashboard + AI Chatbot
    ├── 📄 login.html               ← Firebase Login / Signup / Google Sign-In
    ├── 📄 history.html             ← Question history + search + PDF export
    ├── 📄 tutorial.html            ← Tutorials with progress tracking
    ├── 📄 playground.html          ← DSA playground hub
    ├── 📄 sorting-visualizer.html  ← 5 sorting algorithms visualizer
    ├── 📄 stack-playground.html    ← Stack data structure visualizer
    ├── 📄 queue-simulator.html     ← Queue data structure visualizer
    ├── 📄 code-explainer.html      ← AI Code Explainer (4 modes)
    ├── 📄 profile.html             ← User profile
    ├── 📄 settings.html            ← App settings
    ├── 📄 404.html                 ← Custom 404 page
    ├── 📄 theme.css                ← Unified design system
    ├── 📄 toast.js                 ← Global toast notification system
    ├── 📄 transitions.js           ← Smooth page transitions
    └── 📄 favicon.svg              ← Custom robot favicon
```

---

## 🚀 How to Run Locally

**1. Clone the repository:**
```bash
git clone https://github.com/tanwanimahek/AI-CodeBuddy
cd AI-CodeBuddy
```

**2. Install dependencies:**
```bash
npm install
```

**3. Create your `.env` file:**
```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

**4. Start the server:**
```bash
node server.js
```

**5. Open in browser:**
```
http://localhost:3000
```

**6. Run unit tests** (server must be running):
```bash
npm test
```

---

## 🧪 Unit Tests

16 tests across 5 test suites — all passing:

```
✅ API — /api/ask          (3 tests)
✅ API — /api/history      (8 tests)
✅ API — Rate Limiting     (1 test)
✅ API — 404 Handler       (1 test)
✅ Static Files            (3 tests)

tests 16 | pass 16 | fail 0
```

---

## 💬 Example Prompts

- *"Explain closures in JavaScript with examples"*
- *"Fix this Python recursion error"*
- *"Give me 5 DSA problems on sliding window"*
- *"What is the time complexity of merge sort?"*
- *"Implement binary search in Java"*

---

## 🗺️ Roadmap

- [x] AI-powered coding chatbot
- [x] Secure backend proxy (API key never exposed)
- [x] Firebase Authentication (Email + Google Sign-In)
- [x] Dark / Light mode
- [x] Sorting Visualizer (Bubble, Selection, Insertion, Merge, Quick)
- [x] Stack Playground & Queue Simulator
- [x] AI Code Explainer (Explain, Complexity, Debug, Optimize)
- [x] Server-side history per user with timestamps
- [x] Toast notifications & skeleton loaders
- [x] Mobile responsive with hamburger menu
- [x] Rate limiting (10 req/min per IP)
- [x] 16 unit tests — all passing
- [x] Custom favicon & 404 page
- [x] Deployed on Railway
- [ ] Firebase Firestore for scalable history
- [ ] More DSA visualizers (BFS, DFS, Binary Tree)

---

## 🤝 Contributing

Contributions and suggestions are always welcome!

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push and open a Pull Request

---

## ⭐ Support

If you found this project helpful, please **star ⭐ the repository** — it motivates future upgrades!

---

**Built with ❤️ by Mahek Tanwani**
