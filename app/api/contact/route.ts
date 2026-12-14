import path from "node:path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { siteContent } from "@/lib/data";
import { createSubmission } from "@/lib/content/submissions";
import { getSetting } from "@/lib/content/settings";
import { branchAddresses, siteConfig, type BranchFields } from "@/lib/site-config";

const thankYouContent = siteContent.customerThankYouEmail;

// Comma or newline separated addresses -> a clean array, dropping blanks.
function splitEmails(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((e) => e.trim())
    .filter(Boolean);
}

// Form values go into an HTML email sent from the salon's address, so they
// must never be able to add markup of their own.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// "2026-12-09" (the date input's value) -> "Wednesday, 9 December 2026".
// Anything else is shown as it was sent.
function formatPreferredDate(date: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

interface RequestDetails {
  service?: string;
  date?: string;
  time?: string;
}

function thankYouEmailHtml(name: string, details: RequestDetails, contact: BranchFields & { phone: string; email: string }) {
  const service = details.service && escapeHtml(details.service);
  const body = service
    ? thankYouContent.bodyWithService(service)
    : thankYouContent.bodyGeneric;
  const rows = [
    details.service && [thankYouContent.serviceLabel, details.service],
    details.date && [thankYouContent.dateLabel, formatPreferredDate(details.date)],
    details.time && [thankYouContent.timeLabel, details.time],
  ].filter((row): row is [string, string] => Array.isArray(row));
  const detailsBox = rows.length
    ? `
          <div style="margin:0 0 20px;padding:16px 18px;background-color:#faf5f3;border:1px solid #ecd7d0;border-radius:12px;">
            <p style="margin:0 0 10px;font-size:13px;font-weight:bold;letter-spacing:0.5px;text-transform:uppercase;color:#b29da0;">
              ${thankYouContent.detailsHeading}
            </p>
            <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:15px;line-height:1.6;color:#272939;">
              ${rows
                .map(
                  ([label, value]) =>
                    `<tr><td style="padding:2px 12px 2px 0;color:#71717a;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:2px 0;font-weight:bold;">${escapeHtml(value)}</td></tr>`
                )
                .join("")}
            </table>
          </div>`
    : "";
  const branches = branchAddresses(contact);
  const addressLines = branches
    .map((b) => `<p style="margin:4px 0 0;font-size:12px;color:#b29da0;">${branches.length > 1 && b.label ? `${b.label}: ` : ""}${b.address}</p>`)
    .join("");

  return `
    <div style="background-color:#f4f4f4;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
      <div style="max-width:520px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;">
        <div style="background-color:#ecd7d0;padding:28px 24px;text-align:center;">
          <img src="cid:vr-salon-logo" alt="${siteConfig.name}" width="64" height="64" style="border-radius:8px;" />
        </div>
        <div style="padding:32px 28px;">
          <h1 style="margin:0 0 20px;font-size:22px;color:#272939;text-align:center;">
            ${thankYouContent.heading}
          </h1>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#272939;">
            ${thankYouContent.greeting(escapeHtml(name))}
          </p>
          <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#3f3f46;">
            ${body}
          </p>${detailsBox}
          <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#3f3f46;">
            ${thankYouContent.closing}
          </p>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#272939;">
            ${thankYouContent.signature}
          </p>
        </div>
        <div style="background-color:#272939;padding:20px 24px;text-align:center;">
          <p style="margin:0;font-size:13px;color:#ecd7d0;">${siteConfig.name}</p>
          ${addressLines}
          <p style="margin:4px 0 0;font-size:12px;color:#b29da0;">${contact.phone} · ${contact.email}</p>
        </div>
      </div>
    </div>
  `;
}

// Where a request came from. The ladies' hair ad landing page asks for no
// email (name, phone, service, optional date) and sends ad attribution.
const LANDING_SOURCE = "ladies-hair-landing";
const ATTRIBUTION_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id",
  "gclid", "gbraid", "wbraid", "fbclid", "msclkid", "ttclid",
];

// Mirrors the appointment form. Service/date/time are optional so a plain
// enquiry (name, email, phone, message) still validates. Email is required
// except from the landing page.
const contactSchema = z
  .object({
    source: z.enum(["website", LANDING_SOURCE]).optional(),
    name: z.string().min(2).max(120),
    email: z.union([z.string().email(), z.literal("")]).optional(),
    phone: z.string().min(7).max(30),
    service: z.string().max(120).optional(),
    date: z.string().max(20).optional(),
    time: z.string().max(20).optional(),
    message: z.string().max(4000).optional(),
    attribution: z.record(z.string(), z.string().max(200)).optional(),
    recaptchaToken: z.string().optional(),
  })
  .refine((d) => d.source === LANDING_SOURCE || !!d.email, { path: ["email"] });

async function isRecaptchaValid(token: string | undefined, secretKey: string) {
  if (!token) return false;
  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: secretKey, response: token }),
  });
  const data = await res.json();
  return data.success === true;
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  // Only enforced once RECAPTCHA_SECRET_KEY is actually configured, so the
  // form keeps working during setup and isn't silently broken by a missing key.
  const { RECAPTCHA_SECRET_KEY } = process.env;
  if (RECAPTCHA_SECRET_KEY) {
    const verified = await isRecaptchaValid(parsed.data.recaptchaToken, RECAPTCHA_SECRET_KEY);
    if (!verified) {
      return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 400 });
    }
  }

  const [contact, emailSettings] = await Promise.all([
    getSetting("contactInfo"),
    getSetting("emailSettings"),
  ]);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  // The admin panel's "Email Notifications" setting decides where enquiries
  // go; the CONTACT_TO_EMAIL env var is only a fallback when it is blank.
  const toEmail = emailSettings.toEmail || process.env.CONTACT_TO_EMAIL || contact.email;
  const fromName = emailSettings.fromName || siteConfig.name;
  const ccEmails = splitEmails(emailSettings.ccEmails);
  const bccEmails = splitEmails(emailSettings.bccEmails);

  const { name, phone, service, date, time, message } = parsed.data;
  const email = parsed.data.email || undefined;
  const fromLanding = parsed.data.source === LANDING_SOURCE;
  const pageLabel = fromLanding ? "Ladies hair package page" : undefined;
  // Only the known ad parameters are kept.
  const attribution = Object.fromEntries(
    Object.entries(parsed.data.attribution ?? {}).filter(([key, value]) => ATTRIBUTION_KEYS.includes(key) && value)
  );

  // Record the lead first, before any email work. The admin Submissions tab
  // is the system of record, so a mail outage must never lose an enquiry.
  // Stored generically (formType + fields) so a future form is picked up
  // there with no change needed.
  let recorded = false;
  try {
    await createSubmission({
      formType: fromLanding ? "hair-landing-appointment" : "appointment",
      formLabel: fromLanding ? "Ladies Hair Page — Appointment Request" : "Appointment Request",
      name,
      email,
      phone,
      data: {
        Name: name,
        ...(email ? { Email: email } : {}),
        Phone: phone,
        ...(service ? { Service: service } : {}),
        ...(date ? { "Preferred date": date } : {}),
        ...(time ? { "Preferred time": time } : {}),
        ...(message ? { Message: message } : {}),
        ...(pageLabel ? { Page: pageLabel } : {}),
        ...attribution,
      },
    });
    recorded = true;
  } catch (error) {
    console.error("Failed to record submission:", error);
  }

  // Email is best-effort from here on: if the enquiry is safely stored, the
  // customer gets a success response even when mail is misconfigured or down.
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.error("SMTP environment variables are not configured");
    return recorded
      ? NextResponse.json({ success: true })
      : NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const lines = [
    `Name: ${name}`,
    email && `Email: ${email}`,
    `Phone: ${phone}`,
    service && `Service: ${service}`,
    date && `Preferred date: ${formatPreferredDate(date)}`,
    time && `Preferred time: ${time}`,
    pageLabel && `Page: ${pageLabel}`,
    ...Object.entries(attribution).map(([key, value]) => `${key}: ${value}`),
    message && `\n${message}`,
  ].filter(Boolean);

  try {
    await transporter.sendMail({
      from: `${fromName} <${emailSettings.fromEmail || SMTP_USER}>`,
      to: toEmail,
      cc: ccEmails.length ? ccEmails : undefined,
      bcc: bccEmails.length ? bccEmails : undefined,
      replyTo: emailSettings.replyToEmail || email || undefined,
      subject: `${fromLanding ? "[Ladies hair page] " : ""}${
        service ? `Appointment request: ${service} — ${name}` : `New enquiry from ${name}`
      }`,
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("SMTP send error:", error);
    // Only a hard failure if the enquiry wasn't stored either — otherwise the
    // salon still has it in the admin panel.
    if (!recorded) {
      return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }
  }

  // No email given (the landing page form): nothing to thank them at.
  if (!email) return NextResponse.json({ success: true });

  // Best-effort: the salon already has the lead above, so a failure here
  // shouldn't turn the whole submission into an error for the customer.
  try {
    await transporter.sendMail({
      from: `${fromName} <${emailSettings.fromEmail || SMTP_USER}>`,
      to: email,
      subject: service
        ? thankYouContent.subjectWithService(service)
        : thankYouContent.subjectGeneric,
      html: thankYouEmailHtml(name, { service, date, time }, contact),
      attachments: [
        {
          filename: "logo.webp",
          path: path.join(process.cwd(), "public/images/logo.webp"),
          cid: "vr-salon-logo",
        },
      ],
    });
  } catch (error) {
    console.error("Customer thank-you email failed:", error);
  }

  return NextResponse.json({ success: true });
}
