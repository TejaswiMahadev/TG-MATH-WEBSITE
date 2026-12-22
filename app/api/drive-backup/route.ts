import { createHmac } from "node:crypto";
import { seal, unseal } from "@/lib/drive-backup";
import { validUpload, reportError } from "@/lib/upload-limits";

const failure = () => new Response(null, { status: 502 });
const invalid = () => new Response(null, { status: 400 });

export async function POST(request: Request) {
  const secret = process.env.DRIVE_BACKUP_SECRET;
  const url = process.env.DRIVE_BACKUP_URL;
  if (!url || !secret || secret.length < 32) return new Response(null, { status: 503 });
  try {
    const { type, details, files } = await request.json();
    if (!details || !Array.isArray(files) || !files.every(f => validUpload(f.kind, f.size, f.name)) ||
        !files.every(f => f.name.length <= 255)) return invalid();
    if (type === "startup") {
      if (!details.founderEmail || !details.startupName || files[0]?.kind !== "deck" ||
          files.slice(1).some((f: { kind: string }) => !["report", "video"].includes(f.kind)) ||
          reportError(files.slice(1))) return invalid();
    } else if (type !== "career" || !details.email || !details.jobTitle ||
               files.length !== 1 || files[0].kind !== "resume") return invalid();
    const id = crypto.randomUUID();
    const payload = JSON.stringify({ type, id, time: Date.now(), details, files });
    if (payload.length > 120000) return invalid();
    const signature = createHmac("sha256", secret).update(payload).digest("base64");
    const result = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload, signature }), signal: AbortSignal.timeout(25000) });
    const { ok, sessions } = await result.json();
    if (!result.ok || !ok || sessions.length !== files.length) return failure();
    const tickets = sessions.map((session: string, index: number) => {
      const endpoint = new URL(session);
      if (endpoint.origin !== "https://www.googleapis.com" || endpoint.pathname !== "/upload/drive/v3/files")
        throw new Error("Invalid session");
      return seal({ session, id, type, index, count: files.length, size: files[index].size, exp: Date.now() + 7200000 });
    });
    return Response.json({ tickets }, { headers: { "Cache-Control": "no-store" } });
  } catch { return failure(); }
}

// Only forward chunks to the exact Google session authorized for this file.
export async function PUT(request: Request) {
  try {
    const { session, id, type, index, count, size, exp } = unseal(request.headers.get("x-ticket") || "");
    const offset = Number(request.headers.get("x-offset"));
    const bytes = await request.arrayBuffer();
    const end = offset + bytes.byteLength;
    if (!session || !Number.isSafeInteger(offset) || offset < 0 || !bytes.byteLength ||
        bytes.byteLength > 3145728 || end > size) return invalid();
    const result = await fetch(session, { method: "PUT", redirect: "manual", body: bytes,
      headers: { "Content-Range": `bytes ${offset}-${end - 1}/${size}`, "Content-Type": "application/octet-stream" },
      signal: AbortSignal.timeout(25000) });
    if (result.status === 308 && result.headers.get("range") === `bytes=0-${end - 1}` && end < size)
      return new Response(null, { status: 204 });
    if (!result.ok || end !== size || Number((await result.json()).size) !== size) return failure();
    return Response.json({ receipt: seal({ id, type, index, count, exp, complete: true }) });
  } catch { return failure(); }
}
