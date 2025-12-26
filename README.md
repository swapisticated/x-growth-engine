# X Growth Engine

I built this because I was tired of context-switching. Every time I had a tweet idea, I'd open X, get distracted by the feed, and lose the thought. Or worse — I'd draft something and never post it.

**The fix:** A Telegram bot that lets me post directly from where I already am. No app switching, no algorithmic rabbit holes, no friction. Just type `/post`, send your tweet, done.

It's a personal experiment in removing barriers between having an idea and shipping it.

---

## Features

- **📝 Post Tweets** — Compose and publish tweets directly from Telegram
- **🖼️ Media Support** — Attach up to 4 images to your tweets
- **🤖 AI-Powered Ideas** — Generate creative tweet ideas using Gemini AI
- **🧵 Thread Support** — Create and post Twitter threads
- **✍️ Content Rewriting** — Rewrite your content with AI assistance

---

## 🛠️ Tech Stack

| Technology               | Purpose                          |
| ------------------------ | -------------------------------- |
| **Node.js + TypeScript** | Core runtime & type safety       |
| **Telegram Bot API**     | User interface via chat          |
| **Twitter API v2**       | Tweet publishing & media uploads |
| **Google Gemini AI**     | Content generation               |
| **Fastify**              | Lightweight HTTP server          |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/x-growth-engine.git
cd x-growth-engine
npm install
```

### 2. Configure Environment

Create a `.env` file with your API credentials:

```env
# Telegram
TELEGRAM_BOT_TOKEN=your_telegram_bot_token

# Twitter/X API
TWITTER_API_KEY=your_api_key
TWITTER_API_SECRET=your_api_secret
TWITTER_ACCESS_TOKEN=your_access_token
TWITTER_ACCESS_SECRET=your_access_secret

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Run

```bash
# Development
npm run dev

# Production
npm run build && npm start
```

---

## 💬 Bot Commands

| Command         | Description                         |
| --------------- | ----------------------------------- |
| `/post`         | Start a new tweet (supports images) |
| `/done`         | Publish your composed tweet         |
| `/idea <topic>` | Generate AI tweet ideas             |
| `/thread`       | Compose a Twitter thread            |
| `/rewrite`      | AI-powered content rewriting        |

---

## 📁 Project Structure

```
x-growth-engine/
├── src/
│   ├── bot/
│   │   ├── commands/      # Telegram command handlers
│   │   └── index.ts       # Bot initialization
│   ├── services/
│   │   ├── twitter.ts     # Twitter API integration
│   │   └── ai.ts          # Gemini AI service
│   ├── config/            # Environment configuration
│   └── index.ts           # App entry point
└── package.json
```

---

## 📄 License

ISC

---

<p align="center">
  <strong>💀</strong>
</p>
