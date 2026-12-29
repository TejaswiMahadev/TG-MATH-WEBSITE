import { maxImages, reportError } from "@/lib/upload-limits";
import { backupReference, driveNotice } from "@/lib/drive-backup";
import { verifyUpload, recoveryHtml, deckShareKey } from "@/lib/application-files";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase";

type ApplicationPayload = {
  program: string;
  founderFirstName: string;
  founderLastName: string;
  founderEmail: string;
  founderPhone: string;
  founderLinkedIn: string;

  startupName: string;
  startupWebsite: string;
  startupDescription: string;
  hqCity: string;
  incorporated: string;
  pitchDeck: string;

  productName: string;
  productDescription: string;
  coreTechnology: string;
  technology: string[];
  trl: number;
  testReport: string;
  hasIp: string;

  firstTimeFounder: string;
  accomplishments: string;
  numFounders: string;
  teamSize: string;

  sector: string;
  idealCustomer: string;
  useCases: string;
  businessModel: string[];
  numCustomers: string;
  marqueeCustomers: string;
  mrr: string;
  annualRevenue: string;

  raisedFunding: string;
};

const requiredFields: (keyof ApplicationPayload)[] = [
  "founderFirstName",
  "founderEmail",
  "founderPhone",
  "startupName",
  "startupDescription",
];

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string | number | string[] | undefined) {
  const display = Array.isArray(value) ? value.join(", ") : value;
  if (display === undefined || display === "") return "";
  return `<tr><td style="padding:6px 16px 6px 0;color:#6b6b6b;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:6px 0;font-size:13px;">${escapeHtml(String(display))}</td></tr>`;
}

function buildEmailHtml(data: ApplicationPayload) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;">
      <h2 style="margin-bottom:4px;">New TG MATH application: ${escapeHtml(data.startupName)}</h2>
      <p style="color:#6b6b6b;margin-top:0;font-size:13px;">Program: ${escapeHtml(data.program)}</p>

      <h3 style="margin-bottom:4px;">Founder</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Name", `${data.founderFirstName} ${data.founderLastName || ""}`.trim())}
        ${row("Email", data.founderEmail)}
        ${row("Phone", data.founderPhone)}
        ${row("LinkedIn", data.founderLinkedIn)}
      </table>

      <h3 style="margin-bottom:4px;">Startup</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Website", data.startupWebsite)}
        ${row("Description", data.startupDescription)}
        ${row("HQ City", data.hqCity)}
        ${row("Incorporated", data.incorporated)}
        ${row("Pitch deck", data.pitchDeck)}
      </table>

      <h3 style="margin-bottom:4px;">Product</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Product name", data.productName)}
        ${row("Description", data.productDescription)}
        ${row("Core technology", data.coreTechnology)}
        ${row("Technology", data.technology)}
        ${row("TRL", data.trl)}
        ${row("Test report", data.testReport)}
        ${row("Has IP/patents", data.hasIp)}
      </table>

      <h3 style="margin-bottom:4px;">Team</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("First-time founder", data.firstTimeFounder)}
        ${row("Accomplishments", data.accomplishments)}
        ${row("Number of founders", data.numFounders)}
        ${row("Team size", data.teamSize)}
      </table>

      <h3 style="margin-bottom:4px;">Market</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Sector", data.sector)}
        ${row("Ideal customer", data.idealCustomer)}
        ${row("Use cases", data.useCases)}
        ${row("Business model", data.businessModel)}
        ${row("Number of customers", data.numCustomers)}
        ${row("Marquee customers", data.marqueeCustomers)}
        ${row("MRR (INR)", data.mrr)}
        ${row("Annual revenue (INR)", data.annualRevenue)}
      </table>

      <h3 style="margin-bottom:4px;">Funding</h3>
      <table cellpadding="0" cellspacing="0">
        ${row("Raised funding", data.raisedFunding)}
      </table>

      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #e5e5e5;font-size:13px;color:#555;">
        Review stored applications in the
        <a href="${process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org"}/admin">TG MATH Admin Portal</a>.
      </div>
    </div>
  `;
}

const DEFAULT_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbyk_cp4cEQhU0Dx4WsAoHcM3Ii5LWC1FmIG0a1XHtLY5oiEKirxiDQghJI-5E7Hnrup/exec";

function buildSheetPayload(data: ApplicationPayload) {
  const fullName = `${data.founderFirstName} ${data.founderLastName || ""}`.trim();
  const tech = Array.isArray(data.technology) ? data.technology.join(", ") : "";
  const bizModel = Array.isArray(data.businessModel) ? data.businessModel.join(", ") : "";

  const fields = {
    ...data,
    Timestamp: new Date().toISOString(),
    Program: data.program || "co-working",
    "Founder Name": fullName,
    "First Name": data.founderFirstName,
    "Last Name": data.founderLastName,
    Email: data.founderEmail,
    "Founder Email": data.founderEmail,
    Phone: data.founderPhone,
    "Founder Phone": data.founderPhone,
    LinkedIn: data.founderLinkedIn,
    "Founder LinkedIn": data.founderLinkedIn,
    // The linked Google Forms response tab maps literal labels, including trailing spaces.
    "Name of the Startup": data.startupName,
    "Head Quarters/Operational place": data.hqCity,
    "About Your Startup": data.startupDescription,
    "Is your company Incorporated?": data.incorporated,
    "No of Founders": data.numFounders,
    "About the Product/Solution (Mention the problem it solves and how does it solve)": data.productDescription,
    "AI/ML Techniques used by your startup": tech,
    "Use Case": data.useCases,
    "Did you file any IP Patents?": data.hasIp,
    "Pitch Deck ": data.pitchDeck,
    "Raised any Funding?": data.raisedFunding,
    "Last year annual revenue (INR)": data.annualRevenue,
    "Who is your ideal customer? What is his/her persona?": data.idealCustomer,
    "Startup Name": data.startupName,
    Website: data.startupWebsite,
    "Startup Website": data.startupWebsite,
    Description: data.startupDescription,
    "Startup Description": data.startupDescription,
    "HQ City": data.hqCity,
    Incorporated: data.incorporated,
    "Pitch Deck": data.pitchDeck,
    "Product Name": data.productName,
    "Product Description": data.productDescription,
    "Core Technology": data.coreTechnology,
    Technology: tech,
    TRL: data.trl,
    "Test Report": data.testReport,
    "Has IP": data.hasIp,
    "First-Time Founder": data.firstTimeFounder,
    Accomplishments: data.accomplishments,
    "Number of Founders": data.numFounders,
    "Team Size": data.teamSize,
    Sector: data.sector,
    "Ideal Customer": data.idealCustomer,
    "Use Cases": data.useCases,
    "Business Model": bizModel,
    "Number of Customers": data.numCustomers,
    "Marquee Customers": data.marqueeCustomers,
    MRR: data.mrr,
    "Annual Revenue": data.annualRevenue,
    "Raised Funding": data.raisedFunding,
  };
  // Preserve phone formatting and treat submitted formulas as literal text.
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => {
    if (typeof value !== "string") return [key, value];
    const literal = /^\s*[=+@-]/.test(value) || (/phone/i.test(key) && /^0/.test(value));
    return [key, literal ? "'" + value : value];
  }));
}

async function sendToGoogleSheet(data: ApplicationPayload): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim() || DEFAULT_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) return false;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildSheetPayload(data)),
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    // Apps Script may serve an HTML error page with HTTP 200.
    const body = res.ok ? await res.json().catch(() => null) : null;
    if (
      body && !body.error && body.ok !== false && body.success !== false &&
      (body.ok === true || body.success === true || body.result === "success")
    ) return true;

    // Never log the webhook URL, response body or applicant details.
    console.error("Sheets write unconfirmed", {
      status: res.status,
      contentType: res.headers.get("content-type"),
    });
    return false;
  } catch (error) {
    console.error("Sheets request failed", error instanceof Error ? error.name : "Unknown");
    return false;
  }
}

export async function POST(request: Request) {
  let data: ApplicationPayload;
  const supabase = getSupabaseAdmin();
  let files: string[];
  let backup: string | null;
  let missingFiles: boolean;
  try {
    const form = await request.formData();
    backup = backupReference(form, "startup");
    const details = JSON.parse(String(form.get("details")));
    if (!details || typeof details.program !== "string") throw new Error();
    const tickets = form.getAll("testReport");
    if (tickets.length > maxImages) throw new Error("Too many files");
    const [deck, ...reports] = await Promise.all([
      verifyUpload(supabase, form.get("pitchDeck"), "deck"),
      ...tickets.map(ticket => verifyUpload(supabase, ticket, "report")),
    ]);
    const error = reportError(reports.filter(item => item !== null));
    if (error) return NextResponse.json({ error }, { status: 400 });
    missingFiles = !deck || reports.some(item => !item);
    files = [deck?.path || "", ...reports.map(item => item?.path || "")];
    data = { ...details, pitchDeck: deck?.name || "Missing",
      testReport: reports.map(item => item?.name || "Missing").join(", ") };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  for (const field of requiredFields) {
    if (typeof data[field] !== "string" || !data[field].trim()) {
      return NextResponse.json(
        { error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  const id = crypto.randomUUID();
  let savedToDb = false;
  if (supabase && !missingFiles) {
    try {
      const { error: dbError } = await supabase.from("applications").insert({
        id,
        sheet_status: "pending",
        program: data.program || "co-working",
        founder_first_name: data.founderFirstName,
        founder_last_name: data.founderLastName || "",
        founder_email: data.founderEmail,
        founder_phone: data.founderPhone,
        founder_linkedin: data.founderLinkedIn || "",
        startup_name: data.startupName,
        startup_website: data.startupWebsite || "",
        startup_description: data.startupDescription,
        hq_city: data.hqCity || "",
        incorporated: data.incorporated || "",
        pitch_deck: files[0],
        product_name: data.productName || "",
        product_description: data.productDescription || "",
        core_technology: data.coreTechnology || "",
        technology: Array.isArray(data.technology) ? data.technology : [],
        trl: Number.isFinite(data.trl) ? data.trl : 1,
        test_report: files.slice(1).join("|"),
        has_ip: data.hasIp || "",
        first_time_founder: data.firstTimeFounder || "",
        accomplishments: data.accomplishments || "",
        num_founders: data.numFounders || "",
        team_size: data.teamSize || "",
        sector: data.sector || "",
        ideal_customer: data.idealCustomer || "",
        use_cases: data.useCases || "",
        business_model: Array.isArray(data.businessModel) ? data.businessModel : [],
        num_customers: data.numCustomers || "",
        marquee_customers: data.marqueeCustomers || "",
        mrr: data.mrr || "",
        annual_revenue: data.annualRevenue || "",
        raised_funding: data.raisedFunding || "",
      });
      savedToDb = !dbError;
    } catch {
      console.error("Application insert unavailable", id);
    }
  }
  // The sheet gets a share link to the deck: it opens without signing in.
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://tgmath.org").replace(/\/$/, "");
  const savedToSheet = await sendToGoogleSheet(savedToDb && files[0]
    ? { ...data, pitchDeck: `${siteUrl}/api/admin/attachment?kind=deck&id=${id}&key=${deckShareKey(id)}` }
    : data);
  if (supabase && savedToDb) try {
    const { error } = await supabase.from("applications")
      .update({ sheet_status: savedToSheet ? "confirmed" : "unconfirmed" }).eq("id", id);
    if (error) console.error("Sheets status update failed", id);
  } catch {
    console.error("Sheets status update failed", id);
  }
  const apiKey = process.env.RESEND_API_KEY;
  function finish(emailSent: boolean) {
    if (!savedToDb && !emailSent) return NextResponse.json({
      error: "We could not confirm your submission. Please retry.",
    }, { status: 502 });
    return NextResponse.json({ ok: true, savedToDb, savedToSheet, emailSent, driveBackedUp: !!backup, missingFiles: missingFiles && !backup });
  }
  if (!apiKey) return finish(false);

  const resend = new Resend(apiKey);
  const to = process.env.APPLICATIONS_EMAIL_TO ?? "reachus@tgmath.org";
  const rawFrom = process.env.APPLICATIONS_EMAIL_FROM?.trim();
  const from = rawFrom
    ? rawFrom.includes("@")
      ? rawFrom
      : `${rawFrom} <noreply@tgmath.org>`
    : "TG MATH <noreply@tgmath.org>";

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.founderEmail,
      subject: `${savedToDb ? "" : "[BACKUP] "}Startup Submission Alert — ${data.startupName} (${data.program})`,
      html: driveNotice(backup) + (savedToDb ? "" : recoveryHtml(files.filter(Boolean), missingFiles && !backup)) +
        (savedToSheet ? "" : "<p>Google Sheets sync unconfirmed. Check the admin portal before retrying.</p>") + buildEmailHtml(data),
    });

    if (error) console.error("Application email failed", id);
    return finish(!error);
  } catch {
    console.error("Application email failed", id);
    return finish(false);
  }
}
