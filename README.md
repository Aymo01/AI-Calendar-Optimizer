# 📅 AI Calendar Optimizer

An AI-powered assistant that analyzes your Google Calendar schedule and provides productivity insights and optimization suggestions.

## 🚀 Features

- ✅ Reads daily or weekly calendar events
- ✅ Detects:
  - Overbooked days
  - Free time slots
  - Inefficient scheduling
- ✅ Generates AI insights using Claude API
- ✅ Sends daily reports via Telegram
- ✅ Fully automated with triggers

## 🛠️ Tech Stack

- Google Apps Script
- Claude API (Haiku)
- Google Calendar API
- Telegram Bot API

## ⚙️ How It Works

1. Fetch calendar events
2. Format schedule data
3. Send to Claude API
4. Receive optimization insights
5. Send report via Telegram

## 📊 Example Output

- You have 3 hours of fragmented free time
- Tuesday is overbooked (6+ meetings)
- Suggest batching meetings in afternoon

## 🔧 Setup

1. Open script.google.com
2. Create new project
3. Paste Code.gs
4. Add Script Properties:
   - CLAUDE_API_KEY
   - TELEGRAM_BOT_TOKEN
   - TELEGRAM_CHAT_ID
5. Run once
6. Add daily trigger

## 📸 Demo

![Demo](screenshots/demo.png)

## 🔑 Environment Variables

See `.env.example`

## 📄 License

MIT
