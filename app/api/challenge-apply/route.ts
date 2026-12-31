import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase";

const MAX_BYTES = 4 * 1024 * 1024;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const apiKey = process.env.RESEND_API_KEY;
  if (!form) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (!apiKey) return NextResponse.json({ error: "Email is not configured." }, { status: 500 });

  const fields = new Map<string, string[]>();
  const attachments: { filename: string; content: Buffer }[] = [];
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") {
      fields.set(key, [...(fields.get(key) ?? []), value.slice(0, 3000)]);
    } else if (value.size) {
      if (value.size > MAX_BYTES || !/\.(pdf|docx?)$/i.test(value.name) || attachments.length) {
        return NextResponse.json({ error: "Attach one PDF or Word file under 4 MB." }, { status: 400 });
      }
      attachments.push({ filename: value.name, content: Buffer.from(await value.arrayBuffer()) });
    }
  }

  const rows = [...fields].map(([k, v]) => [k, v.join(", ")] as const);
  const email = rows.map(([, v]) => v).find((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  if (!email) return NextResponse.json({ error: "A valid email is required." }, { status: 400 });

  const reference = "AIC-" + Date.now().toString(36).toUpperCase();
  const name = rows[0]?.[1] ?? "Applicant";
  const { error } = await new Resend(apiKey).emails.send({
    from: "TG MATH <noreply@tgmath.org>",
    to: process.env.APPLICATIONS_EMAIL_TO ?? "reachus@tgmath.org",
    replyTo: email,
    subject: `AI Impact Challenge application ${reference}: ${name.replace(/\s+/g, " ")}`,
    html: `<h2>AI Impact Challenge application ${reference}</h2><table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td valign="top"><b>${esc(k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("")}</table>`,
    attachments,
  });
  if (error) return NextResponse.json({ error: "Could not send the application." }, { status: 502 });

  // A backup copy in the admin enquiries list; the email has already been sent.
  await getSupabaseAdmin()?.from("contact_enquiries").insert({
    name,
    email,
    organization: "",
    topic: `AI Impact Challenge ${reference}`,
    message: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  });

  return NextResponse.json({ reference });
}
