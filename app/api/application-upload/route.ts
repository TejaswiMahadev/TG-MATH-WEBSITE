import { issueUpload } from "@/lib/application-files";
import { validUpload } from "@/lib/upload-limits";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !validUpload(body.kind, body.size, body.name)) return new Response(null, { status: 400 });
  const db = getSupabaseAdmin();
  if (!db) return new Response(null, { status: 503 });
  try {
    return Response.json(await issueUpload(db, body.kind, body.size, body.name),
      { headers: { "Cache-Control": "no-store" } });
  } catch {
    return new Response(null, { status: 503 });
  }
}
