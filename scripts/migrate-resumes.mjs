// Node 22+. Default is a read-only inventory. Run after deploying private downloads.
import { createClient } from "@supabase/supabase-js";
import assert from "node:assert/strict";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const db = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const apply = process.argv.includes("--apply");
const source = db.storage.from("career-documents");
const target = db.storage.from("application-files");
const prefix = new URL("/storage/v1/object/public/career-documents/applications/", url).href;

async function checked(result) {
  const { data, error } = await result;
  if (error) throw new Error("Storage or database operation failed. Check permissions and retry.");
  return data;
}

async function bytes(bucket, key) {
  const blob = await checked(bucket.download(key));
  return Buffer.from(await blob.arrayBuffer());
}

async function migrate({ id, resume_url: old }) {
  const migrated = `resume/${id}-legacy-`;
  if (!old || (!old.startsWith(prefix) && !old.startsWith(migrated))) return 0;
  const legacy = old.startsWith(prefix);
  const name = decodeURIComponent(old.slice(legacy ? prefix.length : migrated.length));
  assert(/^\d+-[\w.-]+$/.test(name), "Unexpected legacy filename. Inspect manually.");
  const from = "applications/" + name;
  const to = migrated + name;
  if (!apply) return legacy ? 1 : 0;
  if (!legacy && !(await checked(source.list("applications", { search: name }))).some(x => x.name === name)) return 0;
  const original = await bytes(source, from);
  assert(original.length > 0, "Empty original");
  if (legacy) {
    const { error } = await target.upload(to, original, { upsert: false, contentType: "application/octet-stream" });
    if (error && Number(error.statusCode) !== 409) throw new Error("Private copy failed");
  }
  assert(original.equals(await bytes(target, to)), "Private copy mismatch");
  if (legacy) {
    await checked(db.from("job_applications").update({ resume_url: to })
      .eq("id", id).eq("resume_url", old).select("id").single());
  }
  const references = await checked(db.from("job_applications").select("id").eq("resume_url", prefix + name));
  if (references.length) return 0;
  await checked(source.remove([from]));
  const remaining = await checked(source.list("applications", { search: name }));
  assert(!remaining.some(x => x.name === name), "Public copy still exists");
  return 1;
}

if (apply) {
  const bucket = await checked(db.storage.getBucket("application-files"));
  assert.equal(bucket.public, false, "Target must be private");
}
let count = 0;
for (let start = 0; ; start += 100) {
  const rows = await checked(db.from("job_applications").select("id,resume_url").order("id").range(start, start + 99));
  for (const row of rows) count += await migrate(row);
  if (rows.length < 100) break;
}
console.log(apply ? "Public copies retired:" : "Legacy rows to migrate:", count);
