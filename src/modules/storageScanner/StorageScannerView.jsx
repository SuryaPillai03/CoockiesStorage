// import { useEffect, useState } from "react";
// import { runStorageScanner } from "./storageScanner";

// export default function StorageScannerView({ onDataReady }) {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     runStorageScanner().then(result => {
//       setData(result);
//       onDataReady(result); // send to central scoring engine
//     });
//   }, [onDataReady]);

//   if (!data) return <p>Scanning browser storage…</p>;

//   return (
//     <div>
//       <h2>Browser Storage & Cookies</h2>

//       <p>
//         <strong>Total items:</strong> {data.summary.totalItems}
//       </p>

//       <p>
//         <strong>Tracking-related:</strong> {data.summary.trackingCount}
//       </p>

//       <p>
//         <strong>Module Risk Score:</strong> {data.moduleRiskScore}
//       </p>

//       <ul>
//         {data.items.map((item, i) => (
//           <li key={i}>
//             {item.name} — {item.storageType} —{" "}
//             <strong>{item.category}</strong>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { runStorageScanner } from "./storageScanner";

export default function StorageScannerView({ onDataReady }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    runStorageScanner().then(result => {
      setData(result);
      onDataReady && onDataReady(result);
    });
  }, [onDataReady]);

  if (!data) return <p>Scanning browser storage…</p>;

  return (
    <div>
      <h2>Browser Storage & Cookies</h2>

      <h3>{data.userSummary.headline}</h3>
      <p>{data.userSummary.description}</p>
      <p><strong>{data.userSummary.keyTakeaway}</strong></p>

      <p><strong>Total items:</strong> {data.summary.totalItems}</p>
      <p><strong>Tracking-related:</strong> {data.summary.trackingCount}</p>
      <p><strong>Module Risk Score:</strong> {data.moduleRiskScore}</p>

      <hr />

      <ul>
        {data.items.map((item, i) => (
          <li key={i} style={{ marginBottom: "16px" }}>
            <strong>{item.name}</strong><br />
            Storage type: {item.storageType}<br />
            Category: <strong>{item.category}</strong><br />
            Persistence: {item.persistence}<br />
            Risk level: <strong>{item.riskLevel}</strong>

            <ul>
              {item.explanation.map((e, idx) => (
                <li key={idx}>{e}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
