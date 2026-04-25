const CLAUDE_API_KEY = PropertiesService.getScriptProperties().getProperty("CLAUDE_API_KEY");
const TELEGRAM_TOKEN = PropertiesService.getScriptProperties().getProperty("TELEGRAM_BOT_TOKEN");
const CHAT_ID = PropertiesService.getScriptProperties().getProperty("TELEGRAM_CHAT_ID");

function analyzeCalendar() {
  const now = new Date();
  const end = new Date();
  end.setDate(now.getDate() + 1);

  const events = CalendarApp.getEvents(now, end);

  let schedule = "";

  events.forEach(event => {
    schedule += `${event.getTitle()} | ${event.getStartTime()} - ${event.getEndTime()}\n`;
  });

  const insights = getAIInsights(schedule);

  sendToTelegram(insights);
}

function getAIInsights(schedule) {
  const url = "https://api.anthropic.com/v1/messages";

  const payload = {
    model: "claude-3-haiku-20240307",
    max_tokens: 200,
    messages: [
      {
        role: "user",
        content: `Analyze this schedule and provide:
- Overbooking issues
- Free time opportunities
- Productivity suggestions

Schedule:
${schedule}`
      }
    ]
  };

  const response = UrlFetchApp.fetch(url, {
    method: "post",
    headers: {
      "x-api-key": CLAUDE_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json"
    },
    payload: JSON.stringify(payload)
  });

  const json = JSON.parse(response.getContentText());
  return json.content[0].text;
}

function sendToTelegram(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

  UrlFetchApp.fetch(url, {
    method: "post",
    payload: {
      chat_id: CHAT_ID,
      text: message
    }
  });
}
