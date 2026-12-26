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

// With cc "91": "98765 43210", "+91 98765-43210", "09876543210" -> "919876543210"
// A number typed with + or 00 already has its country code, so cc is not added.
export function cleanNumber(raw, cc = "91") {
  const text = String(raw).trim();
  let d = text.replace(/\D/g, "");
  if (text.startsWith("+")) return d;
  if (d.startsWith("00")) return d.slice(2);
  // India: the code was typed without "+"
  if (cc === "91" && d.length === 12 && d.startsWith(cc)) return d;
  // Drop the local leading 0 (Italy keeps it)
  if (cc !== "39") d = d.replace(/^0+/, "");
  return d ? cc + d : "";
}
