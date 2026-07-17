// ─── CometAPI / Gemini AI Client ───────────────────────────────────────────
// Uses CometAPI's OpenAI-compatible endpoint to call Gemini 2.0 Flash.
// No extra packages required — uses Node's built-in fetch.

const COMET_BASE_URL =
  process.env.COMET_BASE_URL || "https://api.cometapi.com";
const COMET_API_KEY = process.env.COMET_API_KEY || "";
const GEMINI_MODEL = "gemini-2.0-flash"; // CometAPI model name for Gemini 2.0 Flash

// ─── Core API caller ────────────────────────────────────────────────────────
async function callGemini(systemPrompt, userMessage, maxTokens = 1000) {
  if (!COMET_API_KEY) throw new Error("COMET_API_KEY not set");

  const res = await fetch(`${COMET_BASE_URL}/v1/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${COMET_API_KEY}`,
    },
    body: JSON.stringify({
      model: GEMINI_MODEL,
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`CometAPI error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

// Same but with full message array (for chat history support)
async function callGeminiMessages(systemPrompt, messages, maxTokens = 1000) {
  if (!COMET_API_KEY) throw new Error("COMET_API_KEY not set");

  const res = await fetch(`${COMET_BASE_URL}/v1/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${COMET_API_KEY}`,
    },
    body: JSON.stringify({
      model: GEMINI_MODEL,
      max_tokens: maxTokens,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`CometAPI error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

// ─── WELLNESS SCORE (shared logic) ──────────────────────────────────────────
function calcWellnessScore(log) {
  if (!log) return 72;
  let s = 0;
  s += log.sleep >= 8 ? 25 : log.sleep >= 7 ? 22 : log.sleep >= 6 ? 18 : log.sleep >= 5 ? 10 : 5;
  s += Math.round((10 - (log.stress || 5)) * 2);
  s += Math.round((log.mood || 7) * 1.5);
  s += Math.round((log.energy || 7) * 1.5);
  s += log.water >= 3 ? 10 : log.water >= 2.5 ? 8 : log.water >= 2 ? 6 : log.water >= 1 ? 3 : 1;
  s += log.exercise >= 45 ? 10 : log.exercise >= 30 ? 8 : log.exercise >= 15 ? 5 : 0;
  return Math.min(100, Math.max(0, s));
}

function scoreLabel(s) {
  if (s >= 90) return "Excellent 🌟";
  if (s >= 80) return "Healthy 💚";
  if (s >= 70) return "Good 🌿";
  if (s >= 60) return "Moderate ⚡";
  if (s >= 40) return "Needs Attention 🔸";
  return "Burnout Risk 🔴";
}

// ─── GENERATE WELLNESS REPORT ────────────────────────────────────────────────
async function generateWellnessReport(userName, logData, score) {
  const label = scoreLabel(score);

  if (!COMET_API_KEY) {
    return getFallbackReport(logData, score, label);
  }

  try {
    const systemPrompt = `You are ZCARE's wellness AI. Generate a concise daily wellness report. Respond ONLY with valid JSON, no markdown, no extra text. Format:
{
  "dayClassification": "one word describing the day type",
  "sentiment": "Positive|Neutral|Negative",
  "burnoutRisk": "Low|Moderate|High|Critical",
  "summary": "2-3 sentence summary of wellness performance",
  "recommendations": ["rec1", "rec2", "rec3"],
  "emotion": "Happy|Calm|Motivated|Stressed|Anxious|Tired"
}`;

    const userMessage = `User: ${userName}. Today's check-in data:
Mood: ${logData.mood}/10, Energy: ${logData.energy}/10, Stress: ${logData.stress}/10
Sleep: ${logData.sleep} hours, Water: ${logData.water}L, Exercise: ${logData.exercise} mins
Wellness Score: ${score}/100 (${label})
Journal: "${logData.journal || "No journal entry"}"
Gratitude: "${logData.gratitude || "None"}"`;

    const text = await callGemini(systemPrompt, userMessage, 1000);
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (err) {
    console.error("Gemini wellness report error:", err.message);
    return getFallbackReport(logData, score, label);
  }
}

function getFallbackReport(log, score, label) {
  return {
    dayClassification: log.mood >= 7 ? "Productive" : log.stress >= 7 ? "Stressful" : "Balanced",
    sentiment: log.mood >= 7 && log.stress <= 5 ? "Positive" : log.mood < 5 ? "Negative" : "Neutral",
    burnoutRisk: log.stress >= 8 && log.sleep <= 5 ? "High" : log.stress >= 6 ? "Moderate" : "Low",
    summary: `Your wellness score is ${score}/100. ${log.sleep >= 7 ? "Good sleep duration." : "Sleep could be improved."} ${log.water >= 2 ? "Hydration is on track." : "Try drinking more water."}`,
    recommendations: [
      "Stay hydrated throughout the day",
      "Try a 10-minute walk this evening",
      "Wind down screens 45 mins before bed",
    ],
    emotion: log.mood >= 8 ? "Happy" : log.mood >= 6 ? "Calm" : "Stressed",
  };
}

// ─── ANALYZE JOURNAL ─────────────────────────────────────────────────────────
async function analyzeJournal(content) {
  if (!COMET_API_KEY) {
    return getFallbackJournalAnalysis();
  }

  try {
    const systemPrompt = `Analyze journal entries for emotional wellness. Respond ONLY with valid JSON:
{"sentiment":"Positive|Neutral|Negative","confidence":85,"emotion":"Happy|Calm|Motivated|Stressed|Anxious|Burned Out|Frustrated","summary":"1-2 sentences","suggestion":"1 sentence actionable tip"}`;

    const text = await callGemini(systemPrompt, `Analyze: "${content}"`, 600);
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (err) {
    console.error("Gemini journal analysis error:", err.message);
    return getFallbackJournalAnalysis();
  }
}

function getFallbackJournalAnalysis() {
  return {
    sentiment: "Neutral",
    confidence: 78,
    emotion: "Calm",
    summary: "Your entry shows a balanced emotional state.",
    suggestion: "Continue journaling daily for deeper insights.",
  };
}

// ─── COACH CHAT ──────────────────────────────────────────────────────────────
async function coachChat(userName, userMessage, chatHistory = []) {
  if (!COMET_API_KEY) {
    return getFallbackCoachResponse(userMessage);
  }

  try {
    const systemPrompt = `You are ZCARE's AI Wellness Coach powered by Gemini. You are warm, empathetic, and evidence-based. Give personalized, actionable wellness advice in 2-3 short paragraphs. Use 1-2 relevant emojis naturally. The user's name is ${userName}. Always end with one specific micro-action they can do right now. Be concise and direct.`;

    // Build conversation history (last 10 messages)
    const recentHistory = chatHistory.slice(-10).map((m) => ({
      role: m.role === "ai" ? "assistant" : "user",
      content: m.text,
    }));
    recentHistory.push({ role: "user", content: userMessage });

    const text = await callGeminiMessages(systemPrompt, recentHistory, 1000);
    return text || getFallbackCoachResponse(userMessage);
  } catch (err) {
    console.error("Gemini coach error:", err.message);
    return getFallbackCoachResponse(userMessage);
  }
}

function getFallbackCoachResponse(text) {
  const lower = text.toLowerCase();
  const responses = {
    stress:
      "Your check-in data shows elevated stress. Try a 5-minute box breathing exercise right now: inhale 4 counts, hold 4, exhale 4, hold 4. Repeat 4 times. This activates your parasympathetic system immediately. 🌿",
    sleep:
      "Sleep consistency matters more than duration. Set a fixed wake time — even on weekends — and your circadian rhythm will stabilize within 2 weeks. Start tonight. 🌙",
    energy:
      "Low energy often follows poor sleep or low hydration. Drink 500ml of water right now and take a 10-min outdoor walk. Natural light resets your cortisol clock and boosts afternoon energy. ⚡",
    default:
      "Focus on the basics: sleep before 11pm, drink 2.5L water, and move for 30 minutes daily. Consistency beats perfection every single time. Keep logging — the insights get sharper. 🔮",
  };

  const key =
    lower.includes("sleep") || lower.includes("tired")
      ? "sleep"
      : lower.includes("stress") || lower.includes("anxious")
        ? "stress"
        : lower.includes("energy") || lower.includes("exhausted")
          ? "energy"
          : "default";

  return responses[key];
}

module.exports = {
  calcWellnessScore,
  scoreLabel,
  generateWellnessReport,
  analyzeJournal,
  coachChat,
};
