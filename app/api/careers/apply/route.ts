import { backupReference, driveNotice } from "@/lib/drive-backup";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { verifyUpload, recoveryHtml } from "@/lib/application-files";
import { getSupabaseAdmin } from "@/lib/supabase";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string | undefined) {
  if (!value) return "";
  return `<tr>
    <td style="padding:8px 16px 8px 0;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;font-size:13px;color:#111827;">${value}</td>
  </tr>`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ source: "fallback", jobApplications: [] });
  }

  const { data, error } = await supabase
    .from("job_applications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error || !data) {
    return NextResponse.json({
      source: "fallback",
      jobApplications: [],
      warning: error?.message,
    });
  }

  return NextResponse.json({ source: "supabase", jobApplications: data });
}

export async function POST(request: Request) {
  const supabase = getSupabaseAdmin();
  const fd = await request.formData().catch(() => null);
  if (!fd) return NextResponse.json({ error: "Invalid form." }, { status: 400 });
  const field = (key: string) => String(fd.get(key) || "").trim();
  const careerId = field("careerId");
  const jobTitle = field("jobTitle");
  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const linkedinUrl = field("linkedinUrl");
  const coverNote = field("coverNote");
  if (!jobTitle || !name || !email || !phone) {
    return NextResponse.json(
      { error: "Role, name, email, and phone are required." },
      { status: 400 }
    );
  }

  let resume;
  try {
    resume = await verifyUpload(supabase, fd.get("resume"), "resume");
  } catch {
    return NextResponse.json({ error: "Select a valid PDF up to 10 MB." }, { status: 400 });
  }
  let savedToDb = false;
  if (supabase && resume) {
    try {
      const { error: dbError } = await supabase.from("job_applications").insert({
        career_id: careerId,
        job_title: jobTitle,
        applicant_name: name,
        applicant_email: email,
        applicant_phone: phone,
        linkedin_url: linkedinUrl,
        resume_url: resume.path,
        cover_note: coverNote,
      });
      savedToDb = !dbError;
    } catch {
      console.error("Job application insert unavailable");
    }
  }

  const backup = backupReference(fd, "career");
  const apiKey = process.env.RESEND_API_KEY;
  let emailSent = false;

  if (apiKey) {
    const resend = new Resend(apiKey);
    const to = process.env.CAREERS_EMAIL_TO ?? "hr@tgmath.org";
    const rawFrom = process.env.APPLICATIONS_EMAIL_FROM?.trim();
    const from = rawFrom
      ? rawFrom.includes("@")
        ? rawFrom
        : `${rawFrom} <noreply@tgmath.org>`
      : "TG MATH <noreply@tgmath.org>";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org";
    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    try {
      const { error: mailError } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `${savedToDb ? "" : "[BACKUP] "}Job Application Alert — ${jobTitle} (${name})`,
        html: driveNotice(backup) + (savedToDb ? "" : recoveryHtml(resume ? [resume.path] : [], !resume && !backup)) + `
          <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#111827;">
            <h2 style="margin-bottom:4px;">New Job Application Received</h2>
            <p style="color:#6b7280;margin-top:0;font-size:13px;">
              Position: <strong>${escapeHtml(jobTitle)}</strong> · Submitted ${escapeHtml(submittedAt)} IST
            </p>

            <table cellpadding="0" cellspacing="0" style="width:100%;border-top:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;margin:16px 0;padding:8px 0;">
              ${row("Applicant Name", `<strong>${escapeHtml(name)}</strong>`)}
              ${row("Email", `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`)}
              ${row("Phone", `<a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>`)}
              ${linkedinUrl ? row("LinkedIn / Portfolio", `<a href="${escapeHtml(linkedinUrl)}">${escapeHtml(linkedinUrl)}</a>`) : ""}
            </table>

            ${
              coverNote
                ? `<div style="margin:16px 0;">
                    <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;margin-bottom:6px;">Cover Note</div>
                    <p style="white-space:pre-wrap;background:#f9fafb;border:1px solid #e5e7eb;padding:12px;border-radius:6px;margin:0;font-size:13px;">${escapeHtml(coverNote)}</p>
                  </div>`
                : ""
            }

            <div style="margin-top:20px;font-size:13px;color:#4b5563;">
              Manage stored applications in the <a href="${siteUrl}/admin">TG MATH Admin Portal</a>.
            </div>
          </div>
        `,
      });
      emailSent = !mailError;
    } catch {
      emailSent = false;
    }
  }

  if (!emailSent) console.error("Job application notification failed");
  if (!savedToDb && !emailSent) return NextResponse.json({
    error: "We could not confirm your submission. Please retry.",
  }, { status: 502 });
  return NextResponse.json({ ok: true, savedToDb, emailSent, driveBackedUp: !!backup, missingFiles: !resume && !backup }, { status: 201 });
}
