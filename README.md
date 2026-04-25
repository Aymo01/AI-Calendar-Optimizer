# 📅 AI Calendar Optimizer

An AI-powered assistant that analyzes your Google Calendar schedule and provides productivity insights and optimization suggestions.

## 💡 Why This Project?

Most people have inefficient schedules without realizing it. This system analyzes calendar data using AI and provides actionable insights to improve productivity and time management. 

Designed as a fully automated personal assistant.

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

## 🤖 Automation Flow

1. Fetch today's calendar events
2. Format schedule data
3. Send to Claude API
4. Generate insights
5. Deliver report via Telegram

## 📊 Example AI Output

- Tuesday is overbooked with 6 meetings
- You have 2 hours of fragmented free time
- Suggest batching meetings in the afternoon
- Consider blocking deep work time in the morning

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

---

*Part of the [AI Personal Automation Suite](https://github.com/Aymo01/AI-Calendar-Optimizer)*
