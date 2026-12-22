import { createHmac, timingSafeEqual } from "node:crypto";

export function seal(value: object) {
  const body = Buffer.from(JSON.stringify(value)).toString("base64url");
  const secret = process.env.DRIVE_BACKUP_SECRET;
  if (!secret || secret.length < 32) throw new Error("Drive unavailable");
  const mac = createHmac("sha256", secret).update("drive:" + body).digest("base64url");
  return body + "." + mac;
}

export function unseal(token: string) {
  if (!token || token.length > 8192) throw new Error("Invalid backup token");
  const value = JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString());
  if (!timingSafeEqual(Buffer.from(token), Buffer.from(seal(value))) || value.exp < Date.now())
    throw new Error("Invalid backup token");
  return value;
}

export function backupReference(form: FormData, type: "startup" | "career") {
  try {
    const receipts = form.getAll("driveReceipt").map(t => unseal(String(t)));
    const first = receipts[0];
    if (first?.type !== type || !first.complete || receipts.length !== first.count ||
        new Set(receipts.map(r => r.index)).size !== first.count ||
        receipts.some(r => !r.complete || r.id !== first.id)) throw new Error();
    return first.id as string;
  } catch {
    if (process.env.DRIVE_BACKUP_URL) console.error("Drive backup incomplete", type);
    return null;
  }
}

export function driveNotice(reference: string | null) {
  if (reference) return `<p>Google Drive backup reference: ${reference}</p>`;
  return process.env.DRIVE_BACKUP_URL ? "<p>Google Drive backup incomplete. Check the original submission.</p>" : "";
}
