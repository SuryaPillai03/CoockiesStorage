export function classifyItem(name, persistence) {
  const n = name.toLowerCase();

  const essentialKeywords = [
    "session",
    "auth",
    "csrf",
    "consent",
    "token",
    "login"
  ];

  const trackingKeywords = [
    "ga",
    "gid",
    "ads",
    "ad",
    "track",
    "pixel",
    "fb",
    "analytics"
  ];

  if (essentialKeywords.some(k => n.includes(k))) {
    return "essential";
  }

  if (trackingKeywords.some(k => n.includes(k))) {
    return "tracking";
  }

  // Heuristic fallback
  return persistence === "session" ? "essential" : "tracking";
}

export function persistenceToRisk(persistence) {
  switch (persistence) {
    case "session": return 1;
    case "short": return 2;
    case "medium": return 3;
    case "long": return 4;
    default: return 2;
  }
}
