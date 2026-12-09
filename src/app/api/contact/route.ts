import { NextResponse } from "next/server";
import { cleanContactRequest, looksLikeBot } from "@/lib/contact-request";
import { sendAppointmentEmail } from "@/lib/send-email";

// Receives the appointment request form and emails it to the studio.

function reply(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return reply("Invalid request.", 400);
  }

  // Pretend to succeed so bots learn nothing.
  if (looksLikeBot(body)) {
    return NextResponse.json({ ok: true });
  }

  const cleaned = cleanContactRequest(body);
  if (!cleaned.ok) {
    return reply(cleaned.error, 400);
  }

  const result = await sendAppointmentEmail(cleaned.request);

  if (result === "not-configured") {
    return reply(
      "Online requests are not switched on yet. Please call us instead.",
      503,
    );
  }
  if (result === "failed") {
    return reply(
      "We could not send your request. Please call us instead.",
      502,
    );
  }
  return NextResponse.json({ ok: true });
}
