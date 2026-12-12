/**
 * POST /api/contact: sends website enquiries by email (Vercel serverless function).
 *
 * Used by every form on the site (quote popup, FAQ form, Contact page).
 *  1. Emails the enquiry to the company (MAIL_TO).
 *  2. Sends a short thank-you email to the customer.
 *
 * Settings come from environment variables (Vercel → Project → Settings →
 * Environment Variables). See .env.example for the list.
 */
import nodemailer from "nodemailer";

const env = (k, d = "") => process.env[k] || d;

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .slice(0, 3000);

const FIELDS = [
  ["name", "Name"],
  ["company", "Company"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["type", "Requirement"],
  ["area", "Approx. area (sq ft)"],
  ["location", "Project location"],
  ["message", "Message"],
  ["source", "Form"],
  ["page", "Page"],
];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

  // spam trap: real visitors never fill the hidden "website" field
  if (body.website) return res.status(200).json({ ok: true });

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  if (!name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: "Please fill in your name, phone and a valid email." });
  }

  // clear message when the mail settings are missing on the server
  const missing = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].filter((k) => !process.env[k]);
  if (missing.length) {
    console.error("Mail error: missing environment variables:", missing.join(", "));
    return res.status(500).json({ ok: false, error: `Mail is not set up on the server (missing ${missing.join(", ")}). Please call us.` });
  }

  const transporter = nodemailer.createTransport({
    host: env("SMTP_HOST"),
    port: Number(env("SMTP_PORT", "465")),
    secure: Number(env("SMTP_PORT", "465")) === 465, // 465 = SSL, 587 = STARTTLS
    auth: { user: env("SMTP_USER"), pass: env("SMTP_PASS").replace(/\s+/g, "") }, // app passwords are often pasted with spaces
  });

  const company = env("COMPANY_NAME", "B M Structural Engineering Solutions");
  const from = `"${company}" <${env("MAIL_FROM", env("SMTP_USER"))}>`;
  const rows = FIELDS.filter(([k]) => body[k])
    .map(
      ([k, label]) =>
        `<tr><td style="padding:8px 12px;background:#f1f3f6;font:600 13px Arial;color:#4a5361;width:170px;vertical-align:top">${label}</td>` +
        `<td style="padding:8px 12px;font:14px Arial;color:#1f242b;white-space:pre-wrap">${esc(body[k])}</td></tr>`,
    )
    .join("");

  try {
    // 1. enquiry to the company
    await transporter.sendMail({
      from,
      to: env("MAIL_TO", "balamurugan@bmstructural.in, testmaildigitalnock@gmail.com"),
      replyTo: `"${name}" <${email}>`,
      subject: `New enquiry: ${name}${body.type ? " · " + body.type : ""}`,
      text: FIELDS.filter(([k]) => body[k])
        .map(([k, label]) => `${label}: ${body[k]}`)
        .join("\n"),
      html:
        `<div style="max-width:640px;margin:auto;border:1px solid #e3e7ec">` +
        `<div style="background:#282e36;color:#fff;padding:18px 20px;font:700 18px Arial">New website enquiry</div>` +
        `<table style="width:100%;border-collapse:collapse">${rows}</table>` +
        `<div style="padding:14px 20px;font:12px Arial;color:#7e8a9a">Reply to this email to answer ${esc(name)} directly.</div></div>`,
    });

    // 2. thank-you to the customer (a failure here does not fail the request)
    if (env("SEND_AUTOREPLY", "true") === "true") {
      await transporter
        .sendMail({
          from,
          to: email,
          subject: `We received your enquiry · ${company}`,
          text: `Dear ${name},\n\nThank you for contacting ${company}. Our engineering team will get back to you within one working day.\n\nPhone: ${env("COMPANY_PHONE", "+91 99001 62497")}\n${env("COMPANY_WEBSITE", "www.bmstructural.in")}`,
          html:
            `<div style="max-width:560px;margin:auto;font:15px/1.6 Arial;color:#1f242b">` +
            `<p>Dear ${esc(name)},</p>` +
            `<p>Thank you for contacting <b>${esc(company)}</b>. Our engineering team will get back to you within one working day.</p>` +
            `<p style="color:#4a5361">Phone: ${esc(env("COMPANY_PHONE", "+91 99001 62497"))}<br>${esc(env("COMPANY_WEBSITE", "www.bmstructural.in"))}</p>` +
            `<p style="color:#7e8a9a;font-size:12px">Experience · Dedication · Excellence</p></div>`,
        })
        .catch((e) => console.error("Auto-reply failed:", e.message));
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Mail error:", e.code, e.responseCode, e.message);
    // short reason so the problem can be seen on screen (e.g. EAUTH = wrong password)
    const reason = e.code === "EAUTH" ? "mail login failed" : e.code === "ETIMEDOUT" || e.code === "ESOCKET" || e.code === "ECONNECTION" ? "cannot reach the mail server" : e.code || "unknown";
    return res.status(500).json({ ok: false, error: `Could not send your enquiry (${reason}). Please call us or try again.` });
  }
}
