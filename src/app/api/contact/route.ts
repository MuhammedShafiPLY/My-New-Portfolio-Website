import { portfolioData } from "@/data/portfolioData";

interface ContactRequestBody {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
  source?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const projectType = body.projectType?.trim() || "General Web Inquiry";
  const message = body.message?.trim() ?? "";
  const source = body.source?.trim() || "website";

  if (!name || !EMAIL_REGEX.test(email) || message.length < 4) {
    return Response.json(
      {
        ok: false,
        error:
          "Please provide your name, a valid email address, and a brief project description.",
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

  // Optional production transport: generic webhook URL (e.g., Formspree / custom CRM)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, message, source }),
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
      // Fall through to direct handoff if webhook call fails
    }
  }

  // Optional production transport: Resend API when configured in server env
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
  const resendTo =
    process.env.CONTACT_TO_EMAIL?.trim() || portfolioData.personal.email;

  if (resendApiKey) {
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
      // Fall through to direct handoff if email provider call fails
    }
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
