import { portfolioData } from "@/data/portfolioData";

interface ContactRequestBody {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
  source?: string;
  website?: string; // Honeypot field (must remain empty)
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
  }

  const timestamps = (rateLimitStore.get(clientKey) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    rateLimitStore.set(clientKey, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateLimitStore.set(clientKey, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeSingleLine(value: string | undefined, maxLength: number): string {
  return (value ?? "")
    .replace(/[\r\n\x00-\x1F\x7F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessage(value: string | undefined, maxLength: number): string {
  return (value ?? "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function buildDirectHandoffUrls(
  name: string,
  email: string,
  projectType: string,
  message: string
) {
  const digits = portfolioData.personal.phone.replace(/\D/g, "");
  const cleanBrief = [
    `Hello ${portfolioData.personal.firstName},`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Project Type: ${projectType}`,
    `Details: ${message}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${digits}?text=${encodeURIComponent(cleanBrief)}`;
  const mailtoSubject = encodeURIComponent(
    `Project Inquiry (${projectType}) — ${name}`
  );
  const mailtoBody = encodeURIComponent(cleanBrief);
  const mailtoUrl = `mailto:${portfolioData.personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return { whatsappUrl, mailtoUrl };
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return Response.json(
      {
        ok: false,
        delivered: false,
        error:
          "Too many inquiry attempts in a short period. Please wait a few minutes or contact via WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSec) },
      }
    );
  }

  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return Response.json(
      { ok: false, delivered: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return Response.json(
      { ok: false, delivered: false, error: "Unable to process inquiry." },
      { status: 400 }
    );
  }

  const name = sanitizeSingleLine(body.name, 120);
  const email = sanitizeSingleLine(body.email, 160);
  const projectType =
    sanitizeSingleLine(body.projectType, 100) || "General Web Inquiry";
  const message = sanitizeMessage(body.message, 3000);
  const source = sanitizeSingleLine(body.source, 60) || "website";

  if (name.length < 2 || !EMAIL_REGEX.test(email) || message.length < 4) {
    return Response.json(
      {
        ok: false,
        delivered: false,
        error:
          "Please provide your name, a valid email address, and a brief project description.",
      },
      { status: 400 }
    );
  }

  const urlCount = (message.match(/https?:\/\//gi) || []).length;
  if (urlCount > 6) {
    return Response.json(
      {
        ok: false,
        delivered: false,
        error: "Please limit external links in your initial project description.",
      },
      { status: 400 }
    );
  }

  const { whatsappUrl, mailtoUrl } = buildDirectHandoffUrls(
    name,
    email,
    projectType,
    message
  );

  let configuredProviderAttempted = false;

  // Optional production transport: generic webhook URL (e.g., Formspree / custom CRM)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl && /^https?:\/\//i.test(webhookUrl)) {
    configuredProviderAttempted = true;
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message, source }),
        signal: AbortSignal.timeout(8000),
      });

      if (res.ok) {
        return Response.json({
          ok: true,
          delivered: true,
          mode: "webhook",
          whatsappUrl,
          mailtoUrl,
        });
      }
    } catch {
      // Proceed to fallback email transport or explicit provider failure
    }
  }

  // Optional production transport: Resend API when configured in server env
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  const resendTo =
    process.env.CONTACT_TO_EMAIL?.trim() || portfolioData.personal.email;

  if (resendApiKey) {
    configuredProviderAttempted = true;
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          reply_to: email,
          subject: `New Inquiry (${projectType}) from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\nSource: ${source}\n\n${message}`,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (res.ok) {
        return Response.json({
          ok: true,
          delivered: true,
          mode: "email",
          whatsappUrl,
          mailtoUrl,
        });
      }
    } catch {
      // Do not falsely report delivery if provider failed
    }
  }

  // If a delivery provider WAS configured but rejected/failed, return 502 honestly with direct fallbacks
  if (configuredProviderAttempted) {
    return Response.json(
      {
        ok: false,
        delivered: false,
        mode: "provider-error",
        error:
          "Automated email delivery is temporarily unavailable. Use WhatsApp or direct email below so your brief reaches Muhammed Shafi right away.",
        whatsappUrl,
        mailtoUrl,
      },
      { status: 502 }
    );
  }

  // Transparent handoff when no server mail transport env var is active
  return Response.json({
    ok: true,
    delivered: false,
    mode: "direct-handoff",
    whatsappUrl,
    mailtoUrl,
  });
}
