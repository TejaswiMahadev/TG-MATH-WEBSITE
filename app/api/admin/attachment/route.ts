import { reportPaths } from "@/lib/upload-limits";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { privateBucket, validDeckShareKey } from "@/lib/application-files";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  // A valid share key opens only the saved deck of that one application.
  const key = params.get("key");
  const shared = !!key && !params.has("recovery") && params.get("kind") === "deck" &&
    validDeckShareKey(params.get("id") ?? "", key);
  if (!shared && !(await isAdminAuthenticated())) return new Response(null, { status: 401 });
  const db = getSupabaseAdmin();
  if (!db) return new Response(null, { status: 503 });
  let path = params.get("recovery");
  if (!path) {
    const id = params.get("id");
    const kind = params.get("kind");
    if (!id || !/^[a-f0-9-]{36}$/i.test(id) ||
        (kind !== "resume" && kind !== "deck" && kind !== "report")) {
      return new Response(null, { status: 400 });
    }
    const column = kind === "resume" ? "resume_url" : kind === "deck" ? "pitch_deck" : "test_report";
    const table = kind === "resume" ? "job_applications" : "applications";
    const { data } = await db.from(table).select(`path:${column}`).eq("id", id).maybeSingle();
    const index = Number(params.get("index") ?? 0);
    path = kind === "report" ? reportPaths(data?.path)[index] : data?.path;
    if (!path?.startsWith(kind + "/")) return new Response(null, { status: 404 });
  }
  const split = path.startsWith("report/") && path.endsWith(":2");
  if (split) path = path.slice(0, -2);
  if (!/^(resume|deck|report)\/[a-f0-9-]{36}-[\w.-]+$/i.test(path)) {
    return new Response(null, { status: 404 });
  }
  if (split) {
    // Stream each private half in order without buffering the video in the function.
    const parts = await Promise.all([path, path + ".part2"].map(async key => {
      const { data } = await db.storage.from(privateBucket).createSignedUrl(key, 120);
      return data ? fetch(data.signedUrl, { cache: "no-store" }) : null;
    }));
    if (parts.some(p => !p?.ok || !p.body)) return new Response(null, { status: 404 });
    const stream = new TransformStream();
    void (async () => {
      for (const part of parts) await part!.body!.pipeTo(stream.writable, { preventClose: true });
      await stream.writable.close();
    })().catch(() => { for (const part of parts) void part?.body?.cancel().catch(() => {}); });
    return new Response(stream.readable, { headers: {
      "Content-Type": "application/octet-stream", "Cache-Control": "private, no-store",
      "Content-Disposition": `attachment; filename="${path.split("/")[1].slice(37)}"`,
    } });
  }
  const { data: signed } = await db.storage.from(privateBucket)
    .createSignedUrl(path, 60, { download: path.split("/")[1].slice(37) });
  if (!signed) return new Response(null, { status: 404 });
  return new Response(null, { status: 302, headers: {
    Location: signed.signedUrl, "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer",
  } });
}
