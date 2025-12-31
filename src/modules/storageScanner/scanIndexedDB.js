// export async function scanIndexedDB() {
//   if (!indexedDB.databases) return [];

//   const dbs = await indexedDB.databases();

//   return dbs.map(db => ({
//     name: db.name || "unknown_db",
//     storageType: "indexedDB",
//     persistence: "long"
//   }));
// }


export async function scanIndexedDB() {
  if (!indexedDB.databases) return [];

  const dbs = await indexedDB.databases();

  return dbs.map(db => ({
    name: db.name || "unknown_database",
    storageType: "indexedDB",
    persistence: "long"
  }));
}
