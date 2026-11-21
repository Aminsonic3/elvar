import { NextResponse } from "next/server";
import {
  getMailConfig,
  renderEmailHtml,
  sendMail,
  stripLineBreaks,
} from "../_lib/mailer";
import { checkRateLimit, getClientIp } from "../_lib/rate-limit";
import { orderSchema } from "../../portfolio/_data/order-schema";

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

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { limited, retryAfterSeconds } = checkRateLimit(
    `order:${getClientIp(request)}`,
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

  const values = parsed.data;
  const language =
    values.language === "Other"
      ? `Other (${values.otherLanguage?.trim() || "unspecified"})`
      : values.language;

  const rows = [
    { label: "Email", value: values.email },
    ...(values.phone ? [{ label: "Phone", value: values.phone }] : []),
    { label: "Programming language", value: language },
    { label: "Project name", value: values.projectName },
    ...(values.description
      ? [{ label: "Description", value: values.description }]
      : []),
  ];

  const sent = await sendMail(config, {
    replyTo: values.email,
    subject: `New order: ${stripLineBreaks(values.projectName)}`,
    html: renderEmailHtml("New project order", rows),
  });

  if (!sent) {
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
