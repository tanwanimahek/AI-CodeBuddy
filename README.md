# 🤖 AI CodeBuddy - Your Personal AI-Powered Coding Tutor

> An intelligent, full-stack coding assistant powered by **Google Gemini 2.5 Flash** with a secure Node.js backend, interactive DSA visualizer, and a clean unified UI.

## 🌐 Live Demo
👉 **[https://ai-codebuddy-production.up.railway.app](https://ai-codebuddy-production.up.railway.app)**

---

## ✨ Features

- 🤖 **AI Chatbot** — Ask any coding question and get detailed explanations powered by Gemini 2.5 Flash
- 🔐 **Secure Backend Proxy** — API key hidden server-side using Node.js/Express, never exposed to the client
- 🔑 **Login / Signup** — User authentication with localStorage-based session management
- 🌙 **Dark / Light Mode** — Theme toggle that persists across all pages
- 📊 **Sorting Visualizer** — Animate Bubble, Selection & Insertion Sort with pause/resume, live stats and complexity info
- 📚 **Tutorials Page** — Step-by-step guides with progress tracking for different skill levels
- 🧪 **Playground** — Interactive tools to visualize and practice DSA concepts
- 📜 **Question History** — All past questions saved locally with search and **PDF export**
- 👤 **Profile Page** — Avatar upload, editable fields, DSA progress bars, profile completion tracker
- ⚙️ **Settings** — Change password, update account info, notification preferences
- 📱 **Responsive Design** — Works across desktop, tablet and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Backend | Node.js, Express.js |
| AI Model | Google Gemini 2.5 Flash (via REST API) |
| Deployment | Railway |
| Storage | localStorage (client-side) |
| PDF Export | jsPDF |

---

## 📂 Project Structure

```
📁 AI-CodeBuddy/
├── 📄 server.js              ← Express backend proxy (hides API key)
├── 📄 package.json
├── 📄 .env                   ← API key (never committed)
├── 📄 .gitignore
└── 📁 public/
    ├── 📄 index.html          ← Dashboard + AI Chatbot
    ├── 📄 login.html          ← Login / Signup
    ├── 📄 history.html        ← Question history + PDF export
    ├── 📄 tutorial.html       ← Tutorials with progress
    ├── 📄 playground.html     ← DSA playground hub
    ├── 📄 sorting-visualizer.html ← Interactive sorting visualizer
    ├── 📄 profile.html        ← User profile
    ├── 📄 settings.html       ← App settings
    └── 📄 theme.css           ← Unified design system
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
- [x] Secure backend proxy
- [x] Login / Signup
- [x] Dark / Light mode
- [x] Sorting Visualizer (Bubble, Selection, Insertion)
- [x] PDF history export
- [x] Deployed on Railway
- [ ] Merge Sort & Quick Sort visualizer
- [ ] AI Code Explainer
- [ ] Stack & Queue visualizer
- [ ] Firebase authentication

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
