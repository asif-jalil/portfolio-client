import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";

export const runtime = "nodejs";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return map[c]!;
  });

type Payload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

let cachedTransporter: Transporter | null = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  // Mailjet SMTP: host is fixed; the API key/secret are the SMTP user/pass.
  const user = process.env.MAILJET_API_KEY;
  const pass = process.env.MAILJET_API_SECRET;

  if (!user || !pass) return null;

  cachedTransporter = nodemailer.createTransport({
    host: "in-v3.mailjet.com",
    port: 587,
    secure: false,
    auth: { user, pass },
  });

  return cachedTransporter;
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and message are required." },
      { status: 400 },
    );
  }

  if (name.length > 120 || email.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: "Input too long." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email." }, { status: 400 });
  }

  const fromEmail = process.env.MAILJET_FROM_EMAIL;
  const fromName = process.env.MAILJET_FROM_NAME ?? "Portfolio Contact";
  const toEmail = process.env.MAILJET_TO_EMAIL;
  const toName = process.env.MAILJET_TO_NAME ?? "Asif Jalil";

  const transporter = getTransporter();
  if (!transporter || !fromEmail || !toEmail) {
    return NextResponse.json(
      { error: "Mail service not configured." },
      { status: 500 },
    );
  }

  const subjectLine = subject || `New message from ${name}`;

  const textBody = `From: ${name} <${email}>\n\n${message}`;
  const htmlBody = `
    <div style="font-family:-apple-system,system-ui,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#0e0e10;">
      <p style="font-size:11px;color:#71717a;margin:0 0 16px;text-transform:uppercase;letter-spacing:0.2em;">New portfolio message</p>
      <p style="font-size:14px;margin:0 0 6px;"><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
      ${subject ? `<p style=\"font-size:14px;margin:0 0 6px;\"><strong>Subject:</strong> ${escapeHtml(subjectLine)}</p>` : ""}
      <hr style="border:0;border-top:1px solid #e5e5e5;margin:16px 0;">
      <p style="font-size:16px;line-height:1.6;white-space:pre-wrap;margin:0;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: `"${toName}" <${toEmail}>`,
      replyTo: `"${name}" <${email}>`,
      subject: subjectLine,
      text: textBody,
      html: htmlBody,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] sendMail error", e);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 502 },
    );
  }
}
