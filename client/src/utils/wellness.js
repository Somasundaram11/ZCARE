// ─── WELLNESS SCORE CALCULATION (mirrors server logic) ───
export function calcWellnessScore(log) {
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

export function scoreLabel(s) {
  if (s >= 90) return "Excellent 🌟";
  if (s >= 80) return "Healthy 💚";
  if (s >= 70) return "Good 🌿";
  if (s >= 60) return "Moderate ⚡";
  if (s >= 40) return "Needs Attention 🔸";
  return "Burnout Risk 🔴";
}

export function scoreColor(s) {
  if (s >= 80) return "#1D9E75";
  if (s >= 60) return "#BA7517";
  if (s >= 40) return "#C4714A";
  return "#E24B4A";
}
