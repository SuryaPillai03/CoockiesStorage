export function scanLocalStorage() {
  return Object.keys(localStorage).map(key => ({
    name: key,
    storageType: "localStorage",
    persistence: "long"
  }));
}

export function scanSessionStorage() {
  return Object.keys(sessionStorage).map(key => ({
    name: key,
    storageType: "sessionStorage",
    persistence: "session"
  }));
}
