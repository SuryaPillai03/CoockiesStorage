// import { scanCookies } from "./scanCookies";
// import { scanLocalStorage, scanSessionStorage } from "./scanWebStorage";
// import { scanIndexedDB } from "./scanIndexedDB";
// import { classifyItem, persistenceToRisk } from "./classifyItem";

// export async function runStorageScanner() {
//   const cookies = scanCookies();
//   const local = scanLocalStorage();
//   const session = scanSessionStorage();
//   const indexedDB = await scanIndexedDB();

//   const allItems = [...cookies, ...local, ...session, ...indexedDB];

//   const processed = allItems.map(item => {
//     const category = classifyItem(item.name, item.persistence);
//     const riskScore = persistenceToRisk(item.persistence);

//     return {
//       ...item,
//       category,
//       riskScore
//     };
//   });

//   const trackingItems = processed.filter(i => i.category === "tracking");

//   const moduleRiskScore =
//     trackingItems.reduce((sum, i) => sum + i.riskScore, 0) /
//     (processed.length * 4 || 1);

//   return {
//     module: "storageScanner",

//     summary: {
//       totalItems: processed.length,
//       essentialCount: processed.filter(i => i.category === "essential").length,
//       trackingCount: trackingItems.length,
//       persistentTrackingCount: trackingItems.filter(
//         i => i.persistence !== "session"
//       ).length
//     },

//     storageBreakdown: {
//       cookies: cookies.length,
//       localStorage: local.length,
//       sessionStorage: session.length,
//       indexedDB: indexedDB.length
//     },

//     items: processed,

//     moduleRiskScore: Number(moduleRiskScore.toFixed(2)),

//     educationalNotes: [
//       "Persistent storage allows websites to recognise returning users.",
//       "Session storage is cleared when the browser is closed.",
//       "IndexedDB can store large amounts of data for long periods."
//     ]
//   };
// }


import { scanCookies } from "./scanCookies";
import { scanLocalStorage, scanSessionStorage } from "./scanWebStorage";
import { scanIndexedDB } from "./scanIndexedDB";
import {
  classifyItem,
  persistenceToRisk,
  riskLabel,
  explainItem
} from "./classifyItem";

export async function runStorageScanner() {
  const cookies = scanCookies();
  const local = scanLocalStorage();
  const session = scanSessionStorage();
  const indexedDB = await scanIndexedDB();

  const allItems = [...cookies, ...local, ...session, ...indexedDB];

  const processed = allItems.map(item => {
    const category = classifyItem(item.name, item.persistence);
    const riskScore = persistenceToRisk(item.persistence);

    return {
      ...item,
      category,
      riskScore,
      riskLevel: riskLabel(riskScore),
      explanation: explainItem({ ...item, category })
    };
  });

  const trackingItems = processed.filter(i => i.category === "tracking");

  const moduleRiskScore =
    trackingItems.reduce((sum, i) => sum + i.riskScore, 0) /
    (processed.length * 4 || 1);

  return {
    module: "storageScanner",

    userSummary: {
      headline:
        trackingItems.length > 0
          ? "Persistent browser storage detected"
          : "No significant persistent storage detected",

      description:
        "Websites store data in your browser to function correctly. Some storage is essential, while persistent storage can also be used for analytics or tracking across visits.",

      keyTakeaway:
        trackingItems.length > 0
          ? "Some data remains on your device after you leave the site, which increases tracking potential."
          : "Most detected storage is temporary and low risk."
    },

    summary: {
      totalItems: processed.length,
      essentialCount: processed.filter(i => i.category === "essential").length,
      trackingCount: trackingItems.length,
      persistentTrackingCount: trackingItems.filter(
        i => i.persistence !== "session"
      ).length
    },

    storageBreakdown: {
      cookies: cookies.length,
      localStorage: local.length,
      sessionStorage: session.length,
      indexedDB: indexedDB.length
    },

    items: processed,

    moduleRiskScore: Number(moduleRiskScore.toFixed(2)),

    educationalNotes: [
      "Persistent storage allows websites to recognise returning users.",
      "Session-based storage is cleared when the browser is closed.",
      "Long-term browser storage can increase privacy risks over time."
    ]
  };
}

