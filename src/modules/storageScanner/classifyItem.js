// export function classifyItem(name, persistence) {
//   const n = name.toLowerCase();

//   const essentialKeywords = [
//     "session",
//     "auth",
//     "csrf",
//     "consent",
//     "token",
//     "login"
//   ];

//   const trackingKeywords = [
//     "ga",
//     "gid",
//     "ads",
//     "ad",
//     "track",
//     "pixel",
//     "fb",
//     "analytics"
//   ];

//   if (essentialKeywords.some(k => n.includes(k))) {
//     return "essential";
//   }

//   if (trackingKeywords.some(k => n.includes(k))) {
//     return "tracking";
//   }

//   // Heuristic fallback
//   return persistence === "session" ? "essential" : "tracking";
// }

// export function persistenceToRisk(persistence) {
//   switch (persistence) {
//     case "session": return 1;
//     case "short": return 2;
//     case "medium": return 3;
//     case "long": return 4;
//     default: return 2;
//   }
// }


export function classifyItem(name, persistence) {
  const n = name.toLowerCase();

  const essentialKeywords = [
    "session",
    "auth",
    "csrf",
    "consent",
    "token",
    "login",
    "theme"
  ];

  const trackingKeywords = [
    "ga",
    "gid",
    "track",
    "pixel",
    "ads",
    "analytics",
    "firebase",
    "fb"
  ];

  if (essentialKeywords.some(k => n.includes(k))) {
    return "essential";
  }

  if (trackingKeywords.some(k => n.includes(k))) {
    return "tracking";
  }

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

export function riskLabel(score) {
  if (score <= 1) return "Low";
  if (score <= 2) return "Moderate";
  if (score <= 3) return "High";
  return "Very High";
}

export function explainItem(item) {
  const explanations = [];

  if (item.storageType === "cookie") {
    explanations.push("Stored as a browser cookie.");
  }

  if (item.storageType === "localStorage") {
    explanations.push("Stored in local storage, which remains after the browser is closed.");
  }

  if (item.storageType === "sessionStorage") {
    explanations.push("Stored only for the current browser session.");
  }

  if (item.storageType === "indexedDB") {
    explanations.push("Stored in IndexedDB, a long-term browser storage system.");
  }

  if (item.persistence === "session") {
    explanations.push("This data is cleared when you close the browser.");
  } else {
    explanations.push("This data can remain on your device over time.");
  }

  if (item.category === "tracking") {
    explanations.push(
      "This storage may be used to recognise returning users or analyse behaviour."
    );
  } else {
    explanations.push(
      "This storage is likely used for essential website functionality."
    );
  }

  return explanations;
}

