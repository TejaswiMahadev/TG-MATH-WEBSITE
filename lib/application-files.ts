import { createHmac, timingSafeEqual } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { validUpload, type Kind } from "./upload-limits";

export const privateBucket = "application-files";

function sign(payload: string) {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw new Error("Private storage is not configured");
  return createHmac("sha256", secret).update("application-upload:" + payload).digest("hex");
}

// Share links: whoever has one can download that application's pitch deck, without signing in.
export function deckShareKey(id: string) {
  return sign("deck-share:" + id);
}

export function validDeckShareKey(id: string, key: string) {
  const expected = Buffer.from(deckShareKey(id));
  const given = Buffer.from(key);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function issueUpload(db: SupabaseClient, kind: Kind, size: number, name: string) {
  const safe = name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
  const path = `${kind === "video" ? "report" : kind}/${crypto.randomUUID()}-${safe}`;
  const payload = JSON.stringify({ kind, size, path, name: safe, expires: Date.now() + 7200000 });
  const ticket = JSON.stringify([payload, sign(payload)]);
  const bucket = db.storage.from(privateBucket);
  const { data } = await bucket.createSignedUploadUrl(path, { upsert: false });
  if (data && size > 50_000_000) {
    const { data: second } = await bucket.createSignedUploadUrl(path + ".part2", { upsert: false });
    if (!second) throw new Error("Upload unavailable");
    return { url: data.signedUrl, secondUrl: second.signedUrl, ticket };
  }
  if (!data) throw new Error("Upload unavailable");
  return { url: data.signedUrl, ticket };
}

export async function verifyUpload(db: SupabaseClient | null, value: FormDataEntryValue | null, expected: Kind) {
  if (value === "unavailable") return null;
  if (typeof value !== "string" || value.length > 1024) throw new Error("Invalid upload");
  const [payload, signature] = JSON.parse(value);
  if (!db || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  if (!timingSafeEqual(Buffer.from(sign(payload)), Buffer.from(signature))) throw new Error("Invalid ticket");
  const { kind, size, path, name, expires } = JSON.parse(payload);
  if (expires < Date.now() || !validUpload(kind, size, name) ||
      (kind !== expected && !(expected === "report" && kind === "video"))) throw new Error("Invalid file");
  // Read only the header and server-reported total, even for large video files.
  let header: Buffer;
  let total: number;
  try {
    const { data } = await db.storage.from(privateBucket).createSignedUrl(path, 60);
    if (!data) return null;
    const res = await fetch(data.signedUrl, {
      headers: { Range: "bytes=0-15" }, cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (res.status !== 206) { await res.body?.cancel(); return null; }
    total = Number(res.headers.get("content-range")?.split("/")[1]);
    header = Buffer.from(await res.arrayBuffer());
    if (size > 50_000_000) {
      if (total !== Math.ceil(size / 2)) return null;
      const second = await db.storage.from(privateBucket).createSignedUrl(path + ".part2", 60);
      if (!second.data) return null;
      const part = await fetch(second.data.signedUrl, {
        headers: { Range: "bytes=0-15" }, cache: "no-store", signal: AbortSignal.timeout(10000),
      });
      await part.body?.cancel();
      if (part.status !== 206) return null;
      total += Number(part.headers.get("content-range")?.split("/")[1]);
    }
  } catch { return null; }
  if (total !== size || (kind === "resume" && header.toString("ascii", 0, 5) !== "%PDF-") ||
      (kind === "video" && header.toString("ascii", 4, 8) !== "ftyp" &&
        header.toString("hex", 0, 4) !== "1a45dfa3")) throw new Error("File mismatch");
  return { path: size > 50_000_000 ? path + ":2" : path as string, name: name as string, size: size as number };
}

export function recoveryHtml(paths: string[], missing: boolean) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org";
  return "<p>Backup application. Database save unconfirmed. Check for duplicates before importing.</p>" +
    (missing ? "<p>One or more files could not be verified. Contact the applicant for missing files.</p>" : "") +
    paths.map(path => `<p><a href="${site}/api/admin/attachment?recovery=${encodeURIComponent(path)}">Download ${path.split("/")[0]} after admin login</a></p>`).join("");
}
