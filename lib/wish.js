// Builds and reads the unique greeting link.
// The client name is packed into the link itself, so no database is needed.
// Every link also carries a random id, so no two links are ever identical.

export function makeCode(name) {
  const id = Math.random().toString(36).slice(2, 8);
  const json = JSON.stringify({ n: name, i: id });
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function readCode(code) {
  try {
    const data = JSON.parse(Buffer.from(code, "base64url").toString("utf8"));
    const name = String(data.n || "").trim().slice(0, 40);
    return name || null;
  } catch {
    return null;
  }
}

// "98765 43210", "+91 98765-43210", "09876543210" -> "919876543210"
export function cleanNumber(raw, defaultCc = "91") {
  let d = String(raw).replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10) d = defaultCc + d;
  return d;
}
