import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  website?: string;
};

export async function POST(request: Request) {
  let data: ContactPayload;
  try {
    data = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success to avoid tipping them off.
  if (data.website && data.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 422 },
    );
  }

  // TODO: Connect a delivery provider (e.g. Resend, SendGrid, or a CRM webhook).
  // Read credentials from environment variables, never hard-code them.
  // Example:
  //   await resend.emails.send({ to: siteConfig.email, from, subject, text });
  //
  // For now we log on the server so the form is fully functional end-to-end.
  console.info("New contact submission:", {
    name,
    email,
    company: data.company?.trim() ?? "",
    message,
  });

  return NextResponse.json({ ok: true });
}
