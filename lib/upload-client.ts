import { limits, validUpload, type Kind } from "./upload-limits";

export async function uploadApplicationFile(kind: Kind, file: File) {
  const { size, name } = file;
  if (!validUpload(kind, size, name)) throw new Error(`Select a valid file up to ${limits[kind]} MB.`);
  if (kind === "resume" && await file.slice(0, 5).text() !== "%PDF-") {
    throw new Error("Please attach a valid PDF résumé.");
  }
  try {
    const response = await fetch("/api/application-upload", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, size, name }), signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error();
    const { url, secondUrl, ticket } = await response.json();
    const send = (url: string, file: Blob) => fetch(url, {
      method: "PUT", body: file, headers: { "Content-Type": "application/octet-stream" },
      signal: AbortSignal.timeout(600000),
    });
    if (secondUrl) {
      const middle = Math.ceil(size / 2);
      const parts = await Promise.all([send(url, file.slice(0, middle)), send(secondUrl, file.slice(middle))]);
      if (parts.every(part => part.ok)) return ticket as string;
    } else if ((await send(url, file)).ok) return ticket as string;
  } catch {
    // Continue to the details-only email fallback. Never put the signed URL in the form.
  }
  return "unavailable";
}

// Mirror the browser's originals independently, even if Supabase cannot be reached.
export async function backupApplication(type: "startup" | "career", details: object,
  originals: { kind: Kind; file: File }[], form: FormData) {
  try {
    const files = originals.map(({ kind, file: { size, name } }) => ({ kind, size, name }));
    const response = await fetch("/api/drive-backup", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, details, files }), signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) return;
    const { tickets } = await response.json();
    const chunk = 3 * 1024 * 1024;
    const receipts = await Promise.all(originals.map(async ({ file }, index) => {
      for (let start = 0; start < file.size; start += chunk) {
        const result = await fetch("/api/drive-backup", {
          method: "PUT", headers: { "x-ticket": tickets[index], "x-offset": String(start) },
          body: file.slice(start, start + chunk), signal: AbortSignal.timeout(90000),
        });
        if (!result.ok) throw new Error("Incomplete backup");
        if (start + chunk >= file.size) return (await result.json()).receipt;
      }
    }));
    for (const receipt of receipts) form.append("driveReceipt", receipt);
  } catch {
    // The submission endpoint reports missing receipts to staff.
  }
}
