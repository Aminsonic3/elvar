import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getMailConfig,
  renderEmailHtml,
  sendMail,
  stripLineBreaks,
} from "../_lib/mailer";
import { checkRateLimit, getClientIp } from "../_lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z
    .string()
    .trim()
    .min(1)
    .max(254)
    .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)),
  callDate: z
    .string()
    .trim()
    .max(40)
    .optional()
    .refine(
      (value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value),
      "Invalid call date",
    ),
  message: z.string().trim().min(10).max(2000),
});

function readHoneypot(body: unknown): string {
  if (!body || typeof body !== "object") return "";
  const value = (body as Record<string, unknown>).company;
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Bots that fill the hidden field get a fake success without an email.
  if (readHoneypot(body)) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { limited, retryAfterSeconds } = checkRateLimit(
    `contact:${getClientIp(request)}`,
  );
  if (limited) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  const config = getMailConfig();
  if (!config) {
    return NextResponse.json(
      { ok: false, error: "unavailable" },
      { status: 503 },
    );
  }

  const { name, email, callDate, message } = parsed.data;
  const rows = [
    { label: "Name", value: name },
    { label: "Email", value: email },
    ...(callDate ? [{ label: "Preferred call date", value: callDate }] : []),
    { label: "Message", value: message },
  ];

  const sent = await sendMail(config, {
    replyTo: email,
    subject: `New contact message from ${stripLineBreaks(name)}`,
    html: renderEmailHtml("New contact message", rows),
  });

  if (!sent) {
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
