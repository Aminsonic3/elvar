import { Resend } from "resend";

const DEFAULT_FROM = "onboarding@resend.dev";

export type MailConfig = {
  apiKey: string;
  to: string;
  from: string;
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function getMailConfig(): MailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !to) return null;

  return {
    apiKey,
    to,
    from: process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM,
  };
}

export function renderEmailHtml(
  title: string,
  rows: Array<{ label: string; value: string }>,
): string {
  const body = rows
    .map(
      (row) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0f172a;white-space:nowrap;vertical-align:top">${escapeHtml(
          row.label,
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#334155">${escapeHtml(
          row.value,
        ).replace(/\r?\n/g, "<br />")}</td></tr>`,
    )
    .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#334155">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
      <div style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background:#f1f5f9">
        <h1 style="margin:0;font-size:16px;color:#0f172a">${escapeHtml(title)}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px">${body}</table>
    </div>
  </body>
</html>`;
}

export async function sendMail(config: MailConfig, options: {
  replyTo: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  try {
    const resend = new Resend(config.apiKey);
    const { error } = await resend.emails.send({
      from: config.from,
      to: config.to,
      replyTo: options.replyTo,
      subject: stripLineBreaks(options.subject),
      html: options.html,
    });

    return error === null;
  } catch {
    return false;
  }
}
