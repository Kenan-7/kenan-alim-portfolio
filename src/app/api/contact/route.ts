import { Resend } from "resend";
import { getContactFormValues, validateContactForm } from "@/lib/contact-form";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxRequestBytes = 12_000;
const rateWindowMs = 10 * 60 * 1000;
const rateLimit = 8;
const submissionTimes = new Map<string, number[]>();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: object, status: number) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

function safeEmailSubject(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (submissionTimes.get(key) ?? []).filter((time) => now - time < rateWindowMs);
  if (recent.length >= rateLimit) {
    submissionTimes.set(key, recent);
    return true;
  }
  recent.push(now);
  submissionTimes.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  const requestOrigin = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  if (origin && origin !== requestOrigin) {
    return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ ok: false, message: "Invalid request." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, message: "Invalid request." }, 400);
  }

  if (rawBody.length > maxRequestBytes) {
    return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 413);
  }

  let input: unknown;
  try {
    input = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, message: "Invalid request." }, 400);
  }

  const values = getContactFormValues(input);
  if (!values) {
    return jsonResponse({ ok: false, message: "Invalid request." }, 400);
  }

  if (values.company) {
    return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 400);
  }

  const fieldErrors = validateContactForm(values);
  if (Object.keys(fieldErrors).length > 0) {
    return jsonResponse({ ok: false, fieldErrors }, 422);
  }

  if (isRateLimited(clientKey(request))) {
    return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const fromAddress = fromEmail?.replace(/^.*<|>$/g, "").toLowerCase() ?? "";
  const gmailFromBlocked = fromAddress.endsWith("@gmail.com") || fromAddress.endsWith("@googlemail.com");

  // Names and reasons only — never the values, which would leak the API key.
  const configProblems: string[] = [];
  if (!apiKey) configProblems.push("RESEND_API_KEY is missing");
  if (!toEmail) configProblems.push("CONTACT_TO_EMAIL is missing");
  else if (!emailPattern.test(toEmail)) configProblems.push("CONTACT_TO_EMAIL is not a valid address");
  if (!fromEmail) configProblems.push("CONTACT_FROM_EMAIL is missing");
  else if (!emailPattern.test(fromAddress)) configProblems.push("CONTACT_FROM_EMAIL is not a valid address");
  else if (gmailFromBlocked) configProblems.push("CONTACT_FROM_EMAIL uses a Gmail sender, which Resend will not send from");

  // The three falsy checks are repeated here so TypeScript narrows these to
  // `string` below; the condition is equivalent to `configProblems.length > 0`.
  if (!apiKey || !toEmail || !fromEmail || configProblems.length > 0) {
    console.error(`[contact] Email delivery is not configured: ${configProblems.join("; ")}`);
    return jsonResponse(
      {
        ok: false,
        code: "not_configured",
        message: "Email delivery is not configured yet. Please use Email Me instead.",
      },
      503,
    );
  }

  const name = safeEmailSubject(values.name);
  const suppliedSubject = safeEmailSubject(values.subject);
  const subject = suppliedSubject
    ? `Portfolio Contact — ${name}: ${suppliedSubject}`
    : `Portfolio Contact — Message from ${name}`;

  const text = [
    "New portfolio contact message",
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Subject: ${values.subject || "Not provided"}`,
    "",
    values.message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#16181b;line-height:1.6">
      <h1 style="font-size:20px;margin:0 0 20px">New portfolio contact message</h1>
      <p><strong>Name:</strong> ${escapeHtml(values.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(values.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(values.subject || "Not provided")}</p>
      <hr style="border:0;border-top:1px solid #d9dde3;margin:24px 0" />
      <p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: values.email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error(`[contact] Resend rejected the message: ${error.name} — ${error.message}`);
      return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 502);
    }
  } catch (error) {
    // Message only. Never log the error object, which may carry request details.
    const detail = error instanceof Error ? error.message : "unknown error";
    console.error(`[contact] Failed to send message: ${detail}`);
    return jsonResponse({ ok: false, message: "Your message could not be sent. Please try again." }, 502);
  }

  return jsonResponse({ ok: true }, 200);
}
