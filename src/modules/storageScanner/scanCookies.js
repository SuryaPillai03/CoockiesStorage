// export function scanCookies() {
//   if (!document.cookie) return [];

//   return document.cookie.split(";").map(c => {
//     const name = c.split("=")[0].trim();

//     return {
//       name,
//       storageType: "cookie",
//       persistence: "unknown" // JS cannot reliably read expiry
//     };
//   });
// }


export function scanCookies() {
  if (!document.cookie) return [];

  return document.cookie.split(";").map(c => {
    const name = c.split("=")[0].trim();

    return {
      name,
      storageType: "cookie",
      persistence: "unknown" // JS cannot reliably read expiry
    };
  });
}
